const StatCard = ({ icon: Icon, label, value, accent = "brand" }) => {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${accent}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
