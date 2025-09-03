export const Button = ({
  id,
  title,
  leftIcon,
  rightIcon,
  containerClass
}) => {
  return (
    <button
      className={`
        group 
        relative 
        z-10 w-fit 
        cursor-pointer 
        overflow-hidden 
        rounded-full 
        bg-violet-50 
        px-7 
        py-3 
        text-black 
        ${containerClass}
      `}
      id={id}
    >
      {leftIcon}
      {title}
      {rightIcon}
    </button>
  )
}
