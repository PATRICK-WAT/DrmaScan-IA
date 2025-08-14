import { Link } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

export default function Connecter() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Email invalide.")
        .required("Veuillez entrer votre email."),
      password: Yup.string()
        .min(8, "Le mot de passe doit contenir au moins 8 caractères.")
        .matches(/[A-Za-z]/, "Le mot de passe doit contenir au moins une lettre.")
        .matches(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre.")
        .matches(/[@#$%&*\-?]/, "Le mot de passe doit contenir un caractère spécial.")
        .required("Veuillez entrer votre mot de passe."),
    }),
    onSubmit: async (values, { setSubmitting, setStatus }) => {
      setStatus({ success: true });
      setSubmitting(false);
      try {
      const res = await Axios.post("http://localhost:3003/api/user/register", values);
      localStorage.setItem("token", res.data.token);
      alert("Connexion réussie !");
    } catch (error) {
      console.error("Erreur lors de la connexion :", error);
      alert(error.response ? error.response.data.message : "Erreur de connexion");
      setStatus({ success: false })};
    
    
      // Ici tu peux faire l'envoi àc tonbackend
      // Redirection ou autre logique après connexion réussie
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden flex max-w-5xl w-full transform transition duration-300 hover:scale-[1.02] hover:shadow-2xl">
        <div className="w-full md:w-1/2 p-10">
          <div className="mb-6">
            <h2 className="text-xl font-bold">DermaScan IA</h2>
          </div>
          <h1 className="text-xl font-black">Se connecter</h1>
          <p className="text-gray-500 mb-6">Connectez-vous pour accéder a votre espace personnel</p>
          <form className="space-y-3" onSubmit={formik.handleSubmit} noValidate>
            <input
              type="email"
              name="email"
              placeholder="Email"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-300"
              style={{ width: "100%", padding: 8 }}
            />
            {formik.touched.email && formik.errors.email && (
              <p style={{ color: "red", margin: 0, fontSize: 12 }}>
                {formik.errors.email}
              </p>
            )}

            <input
              type="password"
              name="password"
              placeholder="Mot de passe"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring focus:ring-blue-300"
              style={{ width: "100%", padding: 8 }}
            />
            {formik.touched.password && formik.errors.password && (
              <p style={{ color: "red", margin: 0, fontSize: 12 }}>
                {formik.errors.password}
              </p>
            )}

            <div className="flex items-center justify-between text-sm-">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-blue-500" />
                Se souvenir de moi
              </label>
              <Link to="/Passewod" className="text-blue-500 hover:underline">
                Mot de passe oublié ?
              </Link>
            </div>
           <Link to="/Principale"> <button
              type="submit"
              className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800 transition"
              style={{ padding: "8px 16px" }}
            >
              Se connecter
            </button></Link>
            {formik.status && formik.status.success && (
              <p style={{ color: "green", marginTop: 12 }}>
                Connexion réussie !
              </p>
            )}
            <button
              type="button"
              className="w-full border border-gray-300 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition"
            >
              <img src="src/assets/Diseno-sin-titulo-9.png" className="w-5 h-5" alt="Google" />
              Se connecter avec Google
            </button>
          </form>
          <p className="text-sm text-gray-500 mt-6">
            Vous n'avez pas de compte ?
            <Link to="/Signin" className="text-blue-500"> Créer un compte</Link>
          </p>
        </div>
        <div className="hidden md:flex w-1/2 relative bg-gray-200 items-center justify-center">
          <img src="src/assets/istockphoto-1186513808-612x612.jpg" className="w-full h-full object-cover" alt="illustration" />
          <div className="absolute bottom-6 left-6 right-6  bg-opacity-50 p-4 rounded-xl text-white">
            <p className=" text-sm">
              " Grace a DermaScan IA, nos patients obtiennent un diagnostic rapide et précis, ce qui nous permet de leur offrir un meilleur suivi médical "
            </p>
            <p className="mt-3 font-semibold "> BY DJOFANG NGANKOU PATRICK</p>
          </div>
        </div>
      </div>
    </div>
  );
}