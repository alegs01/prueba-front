const StatCard = ({
  label,
  value,
  icon,
  trend,
  bgGradient = 'from-blue-50 to-blue-100',
  borderColor = 'border-blue-200',
  iconBg = 'bg-blue-100',
  textColor = 'text-blue-600'
}) => {
  return (
    <div className={`bg-gradient-to-br ${bgGradient} rounded-xl border ${borderColor} shadow-sm hover:shadow-md transition-all duration-200 p-6 hover:scale-105 transform`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className={`text-sm font-medium ${textColor}`}>{label}</p>
          <div className="mt-2 flex items-end gap-2">
            <p className="text-3xl font-bold text-gray-800">{value}</p>
            {trend && (
              <span className={`text-xs font-semibold ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </span>
            )}
          </div>
        </div>
        {icon && (
          <div className={`${iconBg} rounded-lg p-3`}>
            <span className="text-2xl">{icon}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
