import "./User.css"
function User(props) {
  return (
    <>
      {props.users.map((item, index) => (
        <div className="divv"    key={index} >
          <h2>Nmae: {item.name}</h2>
          <p>Age: {item.age}</p>
          <p>Address: {item.address}</p>
          <p>Phone: {item.phone}</p>
          <p>weight: {item.weight}</p>
          <p>height:{item.height}</p>
        </div>
      ))}
    </>
  );
}

export default User;