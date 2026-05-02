

interface InputProps {
    state: string;
    setState: React.Dispatch<React.SetStateAction<string>>;
    label: string;
    type?: string;
}

export const AdminInput = ({label, type="text", setState, state}: InputProps) => {
  return (
    <div className="mb-6">
    <label htmlFor={label} className="block mb-2.5 text-sm font-medium text-heading">{label}</label>
    <input type={type} name={label} id={label} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body" placeholder={label} value={state} onChange={(e) => setState(e.target.value)} />
</div> 
  )
}
