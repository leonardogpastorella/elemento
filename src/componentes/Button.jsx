function Button ( {text, bg, onClick, disabled} ) {
    return (
        <button
            className={`${bg} px-4 py-2 ml-4 mt-5`}
            onClick={onClick}
            disabled={disabled}>
            {text}
        </button>
    )
}

export default Button; 