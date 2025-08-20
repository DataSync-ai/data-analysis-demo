// // import Link from "next/link";
// // import styles from "../styles/Home.module.css";

// // export default function Register() {
// //   return (
// //     <div className={styles.wrapper}>
// //       <div className="container">
// //         <h1>
// //           Buat Akun <span className={styles.brand}>DataSync</span>
// //         </h1>
// //         <p className={styles.subtitle}>
// //           Daftar untuk mulai mengunggah dataset dan mendapatkan insight 🚀
// //         </p>

// //         <form className={styles.form}>
// //           <input type="text" placeholder="Nama Lengkap" required />
// //           <input type="email" placeholder="Email" required />
// //           <input type="password" placeholder="Password" required />
// //           <input type="password" placeholder="Konfirmasi Password" required />
// //           <button type="submit" className="primary">Daftar</button>
// //         </form>

// //         <p className={styles.registerText}>
// //           Sudah punya akun?{" "}
// //           <Link href="/index" className={styles.registerLink}>
// //             Masuk disini
// //           </Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }


// import Link from "next/link";
// import styles from "../styles/Home.module.css";

// export default function Register() {
//   return (
//     <div className={styles.wrapper}>
//       <div className="container">
//         <h1>
//           Buat Akun <span className={styles.brand}>DataSync</span>
//         </h1>
//         <p className={styles.subtitle}>
//           Daftar untuk mulai mengunggah dataset dan mendapatkan insight 🚀
//         </p>

//         <form className={styles.form}>
//           <input type="text" placeholder="Nama Lengkap" required />
//           <input type="email" placeholder="Email" required />
//           <input type="password" placeholder="Password" required />
//           <input type="password" placeholder="Konfirmasi Password" required />
//           <button type="submit" className="primary">Daftar</button>
//         </form>

//         <p className={styles.registerText}>
//           Sudah punya akun?{" "}
//           <Link href="/" className={styles.registerLink}>
//             Masuk disini
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }


import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/Home.module.css";

export default function Register() {
  const router = useRouter();

  const handleRegister = (e) => {
    e.preventDefault();

    router.push("/");
  };

  return (
    <div className={styles.wrapper}>
      <div className="container">
        <h1>
          Buat Akun <span className={styles.brand}>DataSync</span>
        </h1>
        <p className={styles.subtitle}>
          Daftar untuk mulai mengunggah dataset dan mendapatkan insight 🚀
        </p>

        <form className={styles.form} onSubmit={handleRegister}>
          <input type="text" placeholder="Nama Lengkap" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <input type="password" placeholder="Konfirmasi Password" required />
          <button type="submit" className="primary">Daftar</button>
        </form>

        <p className={styles.registerText}>
          Sudah punya akun?{" "}
          <Link href="/" className={styles.registerLink}>
            Masuk disini
          </Link>
        </p>
      </div>
    </div>
  );
}
