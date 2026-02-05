function Time() {
  const now = new Date();
  const timeString = now.toLocaleTimeString(); 

  return (
    <div className="time">
      <p>{timeString}</p> 
    </div>
  );
}

export default Time;