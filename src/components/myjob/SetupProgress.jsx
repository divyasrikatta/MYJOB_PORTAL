import "./SetupProgress.css";

const SetupProgress = ({ percentage }) => {
  return (
    <div className="setup-progress-container">
      <div className="setup-progress-label">
        <span className="setup-progress-text">Setup Progress</span>
        <span className="setup-progress-percentage">{percentage}% Completed</span>
      </div>
      <div className="setup-progress-bar">
        <div 
          className="setup-progress-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default SetupProgress;

