import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
type Props = {
  onBack: () => void;
};

function ForgotPassword({ onBack }: Props) {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleReset = async () => {
    try {
      const response = await axios.put(
        "http://localhost:5000/api/auth/reset-password",
        {
          email,
          newPassword,
        }
      );

      toast.success(response.data.message);

      onBack();

    } catch (error: any) {
      toast.error(
        error.response?.data?.message ||
        "Reset Failed"
      );
    }
  };

  return (
    <>
      <button
        className="back-btn"
        onClick={onBack}
      >
        ← Back to Login
      </button>

      <div className="input-group">
        <label>Email</label>

        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>New Password</label>

        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </div>

      <button
        className="login-btn"
        onClick={handleReset}
      >
        Reset Password
      </button>
    </>
  );
}

export default ForgotPassword;