import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./Pages/HomePage";
import AboutUs from "./Pages/AboutUs";
import NavBar from "./components/NavBar";
import RegisterPage from "./Pages/RegisterPage";
import LoginPage from "./Pages/LoginPage";
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import CreateQuestionSetPage from "./Pages/QuestionSet/CreateQuestionSet";
import { jwtDecode } from "jwt-decode";
import AttemptQuizPage from "./Pages/QuestionSet/AttemptQuizPage";
import ListQuestionSetPage from "./Pages/QuestionSet/ListQuestionSetPage";
import ProfilePage from "./Pages/profilePage";
// import RegisterForm from "./RegisterForm";

export interface IAuthState {
  isAuth : boolean;
  role : "admin" | "professional" | "guest";
  
}

export interface IAuthContext extends IAuthState {

  setAuthState: React.Dispatch<React.SetStateAction <IAuthState>>;
}

export interface JWTDecode {
  role :"admin" | "professional";
  id : String;
}

export const AuthContext = createContext<IAuthContext>({
  isAuth: false,
  setAuthState: () => {},
  role: "guest"
});

function App() {

  const [authState, setAuthState] = useState <IAuthState>({
    isAuth: false,
    role :"guest"
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  console.log("auth =>", authState);
  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
        if(!accessToken){
          setIsLoading(false);
           return;
         }
        
        async function fetchdata(){
            axios.get("http://localhost:3000/api/verify/me", {
                headers:{
                    Authorization: `Bearer ${accessToken}`,
                },
                })
                .then((_res) => {
              const {role } = jwtDecode<JWTDecode>(accessToken as string);
          
              setAuthState((prev) => ({
                ...prev,
                isAuth : true,
                role,
              }));
              setIsLoading(false);
            })
            .catch((_error) => {
              localStorage.clear();
              setIsLoading(false);
            });
        }

        fetchdata();
    }, [] );

    if (isLoading)
    { return (<div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-lg font-medium text-gray-700">Loading...</p>
      </div>
    </div>)}
  
  return(
     <> 
     
     <AuthContext.Provider
     value ={{
      isAuth: authState.isAuth,
      role: authState.role,
      setAuthState: setAuthState,
     }}
     >
     <NavBar/>
     <Routes>

      {/* unauth */}
      <Route path="/" element={<HomePage/>}/>
      <Route path="/About" element={<AboutUs/>}/>
      <Route path="/profile" element={<ProfilePage/>}/>

      { authState?.role ==="guest" && ( <>
      <Route path="/Register" element={<RegisterPage/>}/>
      <Route path="/Login" element={<LoginPage/>}/>
      
      </>)}
      

{/* auth routes */}
      {authState?.isAuth && (
        <>
        <Route path="/questionset/list"
        element={<ListQuestionSetPage/>}
        />
        <Route path="questionset/:id/attempt"
        element={<AttemptQuizPage/>}
        />
        </>
      )}


      {/* admin routes */}
      {authState?.role === "admin" && (
        <>
        <Route path = "/admin/questionset/create" element={<CreateQuestionSetPage/>}/>
        </>
      )}

     <Route path="*" element={<div>404 Error</div>}/>
      
     </Routes>
     </AuthContext.Provider>
     
     </>
  );
}
//   const data: {
//     id: number;
//     name: string;
//     email: string;
//     username?: string;
//   }[] = [
//     {
//       name: "BHumi",
//       email: "bhumi122 @gmail.com",
//       username: "bhumi",
//       id: 12,
//     },
//     {
//       name: "neha",
//       email: "nehasapkota14 @gmail.com",
//       username: "nehasap",
//       id: 13,
//     },
//   ];
//   return (
//     <>
//       {/* {data.map((professor) => {
//         return (
//           <ProfessorInformation
//             id={professor.id}
//             name={professor.name}
//             username={professor.username}
//             email={professor.email}
//             key={professor.id}
//           />
//         );
//       })} */}
//       <RegisterForm />
//     </>
//   );

  
// }

export default App;