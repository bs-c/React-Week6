import axios from "axios";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { useEffect } from "react";
const { VITE_API_BASE: API_BASE, VITE_API_PATH: API_PATH } = import.meta.env;

function Login() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (formData) => {
    try {
      // e.preventDefault(); // 關閉 form onSubmit 預設事件 避免網頁刷新
      const { data } = await axios.post(`${API_BASE}/admin/signin`, formData);
      console.log("singIn", data);
      const { token, expired } = data;
      document.cookie = `hexToken=${token};expires=${new Date(expired)};`;
      axios.defaults.headers.common["Authorization"] = token;
      navigate("/admin/product");
    } catch (error) {
      console.log(error.response?.data.message);
      navigate("/login");
    }
  };

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const token = document.cookie.replace(
          /(?:(?:^|.*;\s*)hexToken\s*=\s*([^;]*).*$)|^.*$/,
          "$1",
        );
        if (token) {
          axios.defaults.headers.common.Authorization = token;
          await axios.post(`${API_BASE}/api/user/check`);
          navigate("/admin/product");
        }
      } catch (err) {
        console.error("驗證失敗", err);
        navigate("/login");
      }
    };
    checkAdmin();
  }, []);

  return (
    <div className="container login">
      <div className="row justify-content-center">
        <h1 className="h3 mb-3 font-weight-normal">請先登入</h1>
        <div className="col-8">
          <form
            id="form"
            className="form-signin"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="form-floating mb-3">
              <input
                type="email"
                className="form-control"
                name="username"
                placeholder="name@example.com"
                // value={formData.username}
                // onChange={(e) => handleInputChange(e)}
                // autoFocus
                {...register("username", {
                  required: "請輸入 Email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email 格式不正確",
                  },
                })}
              />
              <label htmlFor="username">Email address</label>
              {errors.username && (
                <p className="text-danger">{errors.username.message}</p>
              )}
            </div>
            <div className="form-floating">
              <input
                type="password"
                className="form-control"
                name="password"
                placeholder="Password"
                // value={formData.password}
                // onChange={(e) => handleInputChange(e)}
                {...register("password", {
                  required: "請輸入密碼",
                  minLength: {
                    value: 6,
                    message: "密碼最少 6 碼",
                  },
                })}
              />
              <label htmlFor="password">Password</label>
            </div>
            <button className="btn btn-lg btn-primary w-100 mt-3" type="submit">
              登入
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
