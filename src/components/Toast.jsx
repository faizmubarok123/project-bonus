const Toast = ({ message, isVisible }) => {
  if (!isVisible) return null;
  return (
    <div style={{position:'fixed',bottom:'24px',left:'50%',transform:'translateX(-50%)',zIndex:50,backgroundColor:'#22c55e',color:'white',padding:'12px 24px',borderRadius:'16px',fontWeight:'600',fontSize:'14px'}}>
      ✅ {message}
    </div>
  );
};
export default Toast;
