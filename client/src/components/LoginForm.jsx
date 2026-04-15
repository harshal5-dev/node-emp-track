const LoginForm = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded bg-white p-8 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold">Login</h2>
        <form>
          <div className="mb-4">
            <label htmlFor="email" className="mb-2 block text-gray-700">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full rounded border px-3 py-2 focus:border-blue-300 focus:ring focus:outline-none"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="mb-2 block text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full rounded border px-3 py-2 focus:border-blue-300 focus:ring focus:outline-none"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded bg-blue-500 py-2 text-white transition duration-200 hover:bg-blue-600"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
