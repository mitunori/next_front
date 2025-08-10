// rafce と入力後タブキーを押しましょう🤗

import Signup from "../..//components/Signup";
import Header from "../../components/Header";
import React from "react";

const signup = () => {
  return (
    <div>
      <Header />
      {/* このloginページで表示する部品のLoginコンポーネントを作成して、以下に読み込みます🤗 */}
      <Signup />
    </div>
  );
};

export default signup;
