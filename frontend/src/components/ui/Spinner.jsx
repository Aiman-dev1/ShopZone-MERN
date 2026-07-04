const Spinner = ({ size = 'md', center = false }) => {
  const sizes = { sm: 'h-5 w-5', md: 'h-8 w-8', lg: 'h-12 w-12' }
  return (
    <div className={center ? 'flex justify-center items-center py-16' : ''}>
      <div className={`animate-spin rounded-full border-4 border-gray-200 border-t-accent ${sizes[size]}`} />
    </div>
  )
}
export default Spinner
