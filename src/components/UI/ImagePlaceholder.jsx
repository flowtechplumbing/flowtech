export default function ImagePlaceholder({ className = '', text = 'Upload your image here' }) {
  return (
    <div
      className={`flex items-center justify-center bg-gray-100 border-2 border-dashed border-gray-400 text-gray-500 text-center text-sm p-4 ${className}`}
      role="img"
      aria-label={text}
    >
      {text}
    </div>
  )
}
