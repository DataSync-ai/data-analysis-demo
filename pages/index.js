// import Link from "next/link";
// import styles from "../styles/Home.module.css";

// export default function Welcome() {
//   return (
//     <div className={styles.wrapper}>
//       <div className="container">
//         <h1>
//           Welcome to <span className={styles.brand}>DataSync</span>
//         </h1>
//         <p className={styles.subtitle}>
//           Unggah Dataset Anda, proses, dan visualisasikan insight dengan mudah 🚀
//         </p>

//         <form className={styles.form}>
//           <input type="email" placeholder="Email" required />
//           <input type="password" placeholder="Password" required />
//           <button type="submit" className="primary">Masuk</button>
//         </form>

//         <p className={styles.registerText}>
//           Belum punya akun?{" "}
//           <Link href="/register" className={styles.registerLink}>
//             Daftar disini
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }


import { useRouter } from "next/router";
import Link from "next/link";
import styles from "../styles/Home.module.css";

export default function Welcome() {
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: nanti validasi login ke backend di sini
    router.push("/dashboard");
  };

  return (
    <div className={styles.wrapper}>
      <div className="container">
        <h1>
          Welcome to <span className={styles.brand}>DataSync</span>
        </h1>
        <p className={styles.subtitle}>
          Unggah Dataset Anda, proses, dan visualisasikan insight dengan mudah 🚀
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" className="primary">Masuk</button>
        </form>

        <p className={styles.registerText}>
          Belum punya akun?{" "}
          <Link href="/register" className={styles.registerLink}>
            Daftar disini
          </Link>
        </p>
      </div>
    </div>
  );
}
