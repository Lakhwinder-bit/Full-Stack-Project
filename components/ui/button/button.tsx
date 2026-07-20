interface ButtonProps {
  title: string;
}

export default function Button({ title }: ButtonProps) {
  return (
    <button className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800">
      {title}
    </button>
  );
}