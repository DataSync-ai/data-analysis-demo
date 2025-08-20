// import { useRouter } from "next/router";

// export default function Login() {
//   const router = useRouter();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     alert("Dummy login success!");
//     router.push("/main");
//   };

//   return (
//     <div>
//       <h2>Log In</h2>
//       <form onSubmit={handleLogin}>
//         <input type="email" placeholder="Email" required />
//         <br />
//         <input type="password" placeholder="Password" required />
//         <br />
//         <button type="submit">Login</button>
//       </form>
//     </div>
//   );
// }

import { useRouter } from "next/router";

export default function Login() {
  const router = useRouter();

  const handleLogin = (e) => {
    e.preventDefault();
    alert("Dummy login success!");
    router.push("/main");
  };

  return (
    <div className="container">
      <h2>Log In</h2>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" required className="input"/>
        <input type="password" placeholder="Password" required className="input"/>
        <button type="submit" className="primary">Login</button>
      </form>
    </div>
  );
}
