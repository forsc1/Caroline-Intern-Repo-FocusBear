function Button({ children, onClick, type = 'button' }) {  return (
    <button
      type={type}
      onClick={onClick}
      className="rounded-lg bg-orange-700 px-6 py-3 font-medium
                 text-white transition-colors hover:bg-orange-800
                 active:bg-orange-900 focus-visible:outline-2
                 focus-visible:outline-offset-4 focus-visible:outline-orange-700"
    >
      {children}
    </button>
  );
}

export default Button;