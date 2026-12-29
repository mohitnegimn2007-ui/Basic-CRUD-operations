import { useRef, useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import axios from "axios";

function App() {
  const [data, setData] = useState([]);
  const [value,setValue]=useState({
    title:"",
    description:""
  });
  const [edit,setEdit]=useState(false);
  async function fetchData() {
    const response = await axios({
      url: "https://6a9c4c1c0ad174e139e925f5.mockapi.io/usercard/userdata",
      method: "get",
    });
    setData([...response.data]);
  }
  async function postData(data){
     if(value.title=="" || value.description=="") return
     const response=await axios({
        url:'https://6a9c4c1c0ad174e139e925f5.mockapi.io/usercard/userdata',
        method:'post',
        data:data
     })
     console.log(value)
     console.log("Posted....")
     setValue({
        title:"",
        description:""
     })
     fetchData();
  }


  console.log(data);

  async function editData(data ){
     if(value.title=="" || value.description=="") return;
     const response= await axios({
      url:`https://6a9c4c1c0ad174e139e925f5.mockapi.io/usercard/userdata/${value.id}`,
      method:"put",
      data:data
     })
     setValue(
     {
      title:"",
      description:""
     }
     )
     setEdit(false)
     fetchData();
  }

  async function deleteData(id){
    const response= await axios(
      {
        url:`https://6a9c4c1c0ad174e139e925f5.mockapi.io/usercard/userdata/${id}`,
        method:'delete'
      }
    )
    console.log("Deleted");
    fetchData();
  }

  return (

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexDirection: "column",
        alignItems: "center",
        gap:'20px'
      }}
    >
      <h1>Basic CRUD Operations App</h1>

      <div>
        <div style={{display:"flex" , justifyContent:"space-evenly"}}>
        <label htmlFor="title">Title:</label>
        <input id="title" type="text" value={value.title} onChange={(evt)=>{
          setValue({...value , title:evt.target.value})
        }} style={{backgroundColor:"white",borderStyle:"solid",borderRadius:"12px",height:"30px" ,width:"500px",color:"black",fontSize:"16px"}} placeholder="Enter your title"/>
        </div>
        <br></br>
        <div style={{display:"flex" , justifyContent:"space-evenly"}}>
        <label htmlFor="des">Description:</label>
        <input id="des" type="text" value={value.description} onChange={(evt)=>{
          setValue({...value , description:evt.target.value})
        }} style={{backgroundColor:"white",borderStyle:"solid",borderRadius:"12px",height:"30px" ,width:"500px",color:"black" , fontSize:"16px"}} placeholder="Enter your description"/>

        </div>
        <br/><br/>
      <div style={{display:"flex" , gap:"10px" , justifyContent:"center"}}>
      <button style={{ width: "100px" , backgroundColor:"pink", fontSize:"16px"}} onClick={fetchData}>
        Fetch
      </button>
        {
          !edit?( <button onClick={()=>{postData({
        title:value.title,
        description:value.description
      })}} style={{width:"100px",height:"40px", backgroundColor:"lightseagreen", fontSize:"16px"}}>
        Post
      </button>):(<button style={{width:'100px' , backgroundColor:"green" , fontSize:"16px",height:"40px"}} onClick={()=>{editData(
        {
          title:value.title,
          description:value.description,
        },
      )}} >Save</button>)
        }

      </div>

      </div>
        
      <div style={{display:"flex",gap:"10px"}}>

      {data.map(function (elem) {
        return (
          <div
            key={elem.id}
            style={{
              backgroundColor: "#222",
              height: "auto",
              width: "200px",
              color:"white",
              display:"flex",
              flexDirection:"column",
              borderStyle:"solid",
              borderColor:"white",
              borderRadius:"15px",
              padding:"10px"
            }}
          >
            
            {/* {"Title:" + elem.title + " Description:" + elem.description} */}
            <p>Title:{" "+elem.title}</p>
            <p>Description:{" "+elem.description}</p>
            <div style={{display:"flex", justifyContent:"space-evenly", marginBottom:"5px"}}>
            <button style={{width:'80px',backgroundColor:'blue', display:'inline-block'}} onClick={(evt)=>{
              setValue({...elem,id:elem.id})
              setEdit(true)}}>Edit</button>
            <button style={{width:'80px',backgroundColor:'tomato', color:'white' , display:'inline'}} onClick={()=>{
              deleteData(elem.id);
            }}>Delete</button>
            </div>
          </div>
        );
      })}
      </div>
    </div>
  );
}

export default App;
