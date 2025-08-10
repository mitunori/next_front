// rafce と入力後タブキーを押しましょう🤗

import Header from "../../components/Header";
import React from "react";
import Login from "../../components/Login";

const login = () => {
  return (
    <div>
      <Header />
      {/* このloginページで表示する部品のLoginコンポーネントを作成して、以下に読み込みます🤗 */}
      <Login />
    </div>
  );
};

export default login;
