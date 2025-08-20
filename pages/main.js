// import Link from "next/link";

// export default function Main() {
//   return (
//     <div>
//       <h1>Main Menu</h1>
//       <ul>
//         <li><Link href="/upload">Upload CSV</Link></li>
//         <li><Link href="/dashboard">Dashboard</Link></li>
//         <li><Link href="/profile">Profile</Link></li>
//       </ul>
//     </div>
//   );
// }


import Link from "next/link";

export default function Main() {
  return (
    <div className="container" style={{ textAlign: "center" }}>
      <h1>Main Menu</h1>
      <p>Select an option:</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Link href="/upload"><button className="primary">Upload CSV</button></Link>
        <Link href="/dashboard"><button className="secondary">Dashboard</button></Link>
        <Link href="/profile"><button className="danger">Profile</button></Link>
      </div>
    </div>
  );
}
