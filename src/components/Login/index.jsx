// rafceと入力後　タブキーを押してください🤗
import React from "react";
import styles from "./style.module.scss";
import Link from "next/link";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import BadgeIcon from "@mui/icons-material/Badge";

const Login = () => {
  return (
    <div className={styles.form}>
      {/*  */}
      <h3 className={styles.form__title}>ログイン</h3>

      <div className={styles.form__item}>
        <label htmlFor="">メールアドレス</label>
        <input type="text" placeholder="メールアドレスを入力してください" />
      </div>

      <div className={styles.form__item}>
        <label htmlFor="">パスワード</label>
        <input type="text" placeholder="パスワードを入力してください" />
      </div>

      <button className={styles.form__btn}>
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
