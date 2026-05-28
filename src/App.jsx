import {useEffect, useState} from "react"
import ProfileCard from "./components/ProfileCard";

const App = () => {
 const[ loading, setLoading] = useState(false);
 const [error, setError] = useState(null);
 const[users, setUsers] = useState([]);

 useEffect(() =>{
    const getUsers = async () =>{
        setLoading(true);
      try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok){
          console.log('Response Failed')
        }

        const data =await response.json();

        console.log(data);
        setUsers(data);
      } catch(error) {
        console.log(error)
        setError(error)

      }finally{
        setLoading(false);
      }
    }

    getUsers();
 }, [])

 if (loading) return <div className="screen flex items-center justify-center"><p className="text-lg font-semibold">Loading...</p></div>

 if (error) return <div className="screen flex items-center justify-center"><p className="text-lg font-semibold text-red-500">Failed to fetch data</p></div>

  return (
    <div className="h-screen w-full flex gap-5 flex-wrap">
        {users.map((user,index) => {
            return(
              <ProfileCard key={index} name={user.name} cardImg={'bg-blue-300'} regNo={user.email} 
              department={user.phone} faculty={user.company.name} />
            )
            })}
    </div>
  )

}
export default App