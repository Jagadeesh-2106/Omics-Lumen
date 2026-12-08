import { useId, useRef, useState } from 'react'
import type { ChangeEvent, DragEvent } from 'react'
import type { LucideIcon } from 'lucide-react'
import { CloudUpload, FileText, X } from 'lucide-react'

export type UploadFormat = {
  label: string
  extensions: string[]
}

type OmicsUploadCardProps = {
  name: string
  description: string
  icon: LucideIcon
  formats: UploadFormat[]
}

function fileIdentity(file: File) {
  return `${file.name}\u0000${file.size}\u0000${file.lastModified}`
}

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`
}

export function OmicsUploadCard({ name, description, icon: ModalityIcon, formats }: OmicsUploadCardProps) {
  const inputId = useId()
  const headingId = useId()
  const errorId = useId()
  const fileInput = useRef<HTMLInputElement>(null)
  const selectedFilesRef = useRef<File[]>([])
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<string[]>([])
  const [isDragging, setIsDragging] = useState(false)
  const acceptedExtensions = formats.flatMap((format) => format.extensions)

  function addFiles(fileList: FileList | File[]) {
    const additions: File[] = []
    const messages: string[] = []
    const existing = new Set(selectedFilesRef.current.map(fileIdentity))

    for (const file of Array.from(fileList)) {
      const fileName = file.name.toLowerCase()
      const matchingExtension = acceptedExtensions.find((extension) => fileName.endsWith(extension))

      if (!matchingExtension) {
        messages.push(`${file.name} is not a supported ${name} file. Choose ${acceptedExtensions.join(', ')}.`)
        continue
      }

      const identity = fileIdentity(file)
      if (existing.has(identity)) {
        messages.push(`${file.name} is already selected for ${name}. Remove it first or choose another file.`)
        continue
      }

      existing.add(identity)
      additions.push(file)
    }

    if (additions.length > 0) {
      const nextFiles = [...selectedFilesRef.current, ...additions]
      selectedFilesRef.current = nextFiles
      setSelectedFiles(nextFiles)
    }

    setErrors(messages)
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    if (input.files) addFiles(input.files)
    input.value = ''
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault()
    setIsDragging(false)
    addFiles(event.dataTransfer.files)
  }

  function removeFile(fileToRemove: File) {
    const identity = fileIdentity(fileToRemove)
    const nextFiles = selectedFilesRef.current.filter((file) => fileIdentity(file) !== identity)
    selectedFilesRef.current = nextFiles
    setSelectedFiles(nextFiles)
    setErrors([])
  }

  return (
    <section aria-labelledby={headingId} className="omics-upload-card card" data-modality={name}>
      <header className="omics-upload-card-heading">
        <span aria-hidden="true" className="modality-icon"><ModalityIcon size={20} strokeWidth={1.8} /></span>
        <div>
          <h3 id={headingId}>{name}</h3>
          <p>{description}</p>
        </div>
      </header>

      <div
        aria-label={`File drop area for ${name}`}
        aria-describedby={errors.length ? errorId : undefined}
        className={`upload-dropzone${isDragging ? ' is-dragging' : ''}`}
        onDragEnter={(event) => {
          event.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={(event) => {
          const nextTarget = event.relatedTarget
          if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setIsDragging(false)
        }}
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        role="group"
      >
        <input
          accept={acceptedExtensions.join(',')}
          aria-hidden="true"
          className="visually-hidden-file-input"
          id={inputId}
          multiple
          onChange={handleInputChange}
          ref={fileInput}
          tabIndex={-1}
          type="file"
        />
        <span aria-hidden="true" className="dropzone-icon"><CloudUpload size={23} strokeWidth={1.7} /></span>
        <p className="dropzone-prompt">Drop {name.toLowerCase()} files here</p>
        <p className="dropzone-or">or</p>
        <button className="btn btn-secondary browse-files-button" onClick={() => fileInput.current?.click()} type="button">
          Browse files
        </button>
      </div>

      <p className="supported-formats"><strong>Supported extensions:</strong> {acceptedExtensions.join(' · ')}</p>

      {errors.length > 0 && (
        <div className="upload-errors" id={errorId} role="alert">
          {errors.map((error) => <p key={error}>{error}</p>)}
        </div>
      )}

      <div aria-live="polite" className="selected-files-region">
        <div className="selected-files-heading">
          <span>Selected files</span>
          <span>{selectedFiles.length}</span>
        </div>
        {selectedFiles.length === 0 ? (
          <p className="empty-files-message">No files selected</p>
        ) : (
          <ul aria-label={`${name} selected files`} className="selected-file-list">
            {selectedFiles.map((file) => (
              <li className="selected-file" key={fileIdentity(file)}>
                <FileText aria-hidden="true" className="file-list-icon" size={17} />
                <span className="selected-file-details">
                  <span className="selected-file-name" title={file.name}>{file.name}</span>
                  <span className="selected-file-size">{formatFileSize(file.size)}</span>
                </span>
                <button
                  aria-label={`Remove ${file.name} from ${name}`}
                  className="remove-file-button"
                  onClick={() => removeFile(file)}
                  type="button"
                >
                  <X aria-hidden="true" size={16} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}