import type { ReactElement } from "react";

interface ButtonProps {
    variant: 'primary' | 'secondary';
    text: String;
    startIcon: ReactElement;
    onClick?: () => void;
    loading?: boolean
}

const variantClass = {
    primary: `bg-(--purple-dark) text-white `,
    secondary: 'bg-(--purple-light) text-(--purple-dark)'
}

const Button = ({variant, text, startIcon, onClick, loading}: ButtonProps) => {

  return (
    <button className={`flex items-center gap-2 px-4 py-2 rounded-md ${variantClass[variant]} font-light ${loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:opacity-90'} `} onClick={onClick} disabled={loading}>

        {loading && <Spinner />}

        {!loading && startIcon}

        <span>{text}</span>
    </button>
  )
}

const Spinner = () => (
    <div className="w-full flex items-center justify-center">
        <div className="flex-col gap-4 w-full flex items-center justify-center">
        <div
            className="w-7 h-7 border-4 border-transparent text-(--purple-light) text-4xl animate-spin flex items-center justify-center border-t-(--purple-light) rounded-full"
        >
            <div
            className="w-5 h-5 border-4 border-transparent text-white text-2xl animate-spin flex items-center justify-center border-t-white rounded-full"
            ></div>
        </div>
        </div>

    </div>
)


export default Button