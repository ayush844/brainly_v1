
function Input({placeholder, onChange, ref, loading}: {placeholder: string, onChange: () => void, ref?: any, loading?: boolean}) {
  return (
    <input ref={ref} disabled={loading} className="w-full rounded-md border border-gray-300 p-2 m-2 ml-0" type="text" placeholder={placeholder} onChange={onChange} />
  )
}


export default Input
