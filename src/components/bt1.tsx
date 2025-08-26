import { useState } from "react"; 

function Execise01() {
  const [name] = useState("Nguyen Huu Dai"); 

  return <p>Ho va Ten: {name}</p>;
}
export default Execise01;
