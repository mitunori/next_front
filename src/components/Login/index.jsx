// rafceと入力後　タブキーを押してください🤗
import React, { useState } from "react";
import styles from "./style.module.scss";
import Link from "next/link";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import BadgeIcon from "@mui/icons-material/Badge";
import apiClient from "../../lib/apiClient";
import { useRouter } from "next/navigation";

const Login = () => {
  // 画面遷移をさせるためにuseRouterを使えるように準備する🤗
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 送信処理🤗
  const handleLogin = async () => {
    try {
      const response = await apiClient.post("/api/auth/login", {
        email, //useStateで保持しているか、react-hook-formで保持しているかどちらかになります🤗
        password,
      });
      // jwt トークンを localStrageに保存(トークンというのは乗車チケットだと思ってください🤗)
      localStorage.setItem("token", response.data.token);
      // ログイン成功後（つまり乗車券が発行されたらページを移動させる🤗）
      router.push("/");
    } catch (error) {
      console.log(error);
      alert("入力内容が正しくないため、ログインできません🤗");
    }
    // この下は消さない
  };

  return (
    <div className={styles.form}>
      {/*  */}
      <h3 className={styles.form__title}>ログイン</h3>

      <div className={styles.form__item}>
        <label htmlFor="">メールアドレス</label>
        <input
          type="text"
          placeholder="メールアドレスを入力してください"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className={styles.form__item}>
        <label htmlFor="">パスワード</label>
        <input
          type="text"
          placeholder="パスワードを入力してください"
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button onClick={handleLogin} className={styles.form__btn}>
        <AutoAwesomeIcon color="primary" />
        <AutoAwesomeIcon sx={{ color: "red" }} />
        {/* <AutoAwesomeIcon style={{ color: "red" }} /> */}
        ログイン
      </button>

      {/*  */}
    </div>
  );
};

export default Login;
