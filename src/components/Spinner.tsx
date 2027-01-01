const Spinner = ({ label }: { label: string }) => (
  <div role="status" className="flex justify-center py-10">
    <span className="size-9 animate-spin rounded-full border-4 border-current border-r-transparent" />
    <span className="sr-only">{label}</span>
  </div>
)

export default Spinner
