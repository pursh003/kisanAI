import { useRef, useState } from 'react'

export default function ImageUploader({ onChange, accept = 'image/*' }) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)

  const pick = () => inputRef.current?.click()
  const onFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    onChange?.(file)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <input ref={inputRef} type="file" accept={accept} onChange={onFile} style={{ display: 'none' }} />
      <button onClick={pick} style={{ background: '#16a34a', color: '#fff', border: 0, padding: '8px 12px', borderRadius: 8 }}>Choose Image</button>
      {preview && (
        <img src={preview} alt="preview" style={{ maxWidth: '100%', borderRadius: 12, border: '1px solid #e2e8f0' }} />
      )}
    </div>
  )
}
