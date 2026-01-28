const Card = ({
  title,
  children,
  icon,
  bgColor = 'bg-white',
  borderColor = 'border-gray-200',
  className = ''
}) => {
  return (
    <div className={`${bgColor} rounded-xl border ${borderColor} shadow-sm hover:shadow-lg transition-shadow duration-200 p-6 ${className}`}>
      {title && (
        <div className="flex items-center gap-3 mb-4">
          {icon && <div className="text-2xl">{icon}</div>}
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;
