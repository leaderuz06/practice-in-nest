interface TextAreaProps {
    state: string;
    setState: React.Dispatch<React.SetStateAction<string>>;
    label: string;
}

const TextArea = ({state, setState, label}: TextAreaProps) => {
  return (
    <div className="mb-6">
        <label htmlFor="message" className="block mb-2.5 text-sm font-medium text-heading">{label}</label>
        <textarea id="message" rows={4} className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body" placeholder="Write your thoughts here..." value={state} onChange={(e) => setState(e.target.value)}></textarea>
</div> 
  )
}

export default TextArea