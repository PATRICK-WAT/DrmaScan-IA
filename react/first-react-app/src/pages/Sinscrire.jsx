import { Link } from "react-router-dom"
import { useFormik } from "formik"
import * as Yup from "yup";

export default function Sinscrire() {
    const formik = useFormik({
        initialValues: {
            nom: "",
            prenom: "",
            email: "",
            motdepasse: "",
            Role: "",
        },
        validationSchema: Yup.object({
            nom: Yup.string()
                .min(5, "Votre nom doit comporter au moins 5 caractères")
                .required("Veuillez entrer votre nom"),
            prenom: Yup.string()
                .min(2, "Votre prénom doit comporter au moins 2 caractères")
                .required("Veuillez entrer votre prénom"),
            email: Yup.string()
                .email("Email invalide")
                .required("Veuillez entrer votre email"),
            motdepasse: Yup.string()
                .min(6, "Le mot de passe doit comporter au moins 6 caractères")
                .required("Veuillez entrer un mot de passe"),
            Role: Yup.string()
                .oneOf(["patient", "dermatologue"], "Veuillez sélectionner un rôle")
                .required("Veuillez sélectionner un rôle"),
        }),
        onSubmit: (values) => {
            console.log("success", values);
            // Ici tu peux faire l'envoi à ton backend
        },
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-blue-700 p-4">
            <div className="bg-white shadow-lg rounded-2xl overflow-hidden flex max-w-5xl w-full">
                <div className="w-full md:w-1/2 p-10">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold">DermaScan IA</h2>
                    </div>
                    <h1 className="text-2xl font-bold nb-2">Créer un compte</h1>
                    <p className="text-gray-500 mb-6">
                        Commencez dès aujourd'hui avec votre essai gratuit de 30 jours.
                    </p>
                    <form className="space-y-3" onSubmit={formik.handleSubmit}>
                        <input
                            type="text"
                            name="nom"
                            placeholder="Nom"
                            className="w-full border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring focus:ring-blue-300"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.nom}
                        />
                        {formik.touched.nom && formik.errors.nom && (
                            <p className="text-red-500">{formik.errors.nom}</p>
                        )}

                        <input
                            type="text"
                            name="prenom"
                            placeholder="Prénom"
                            className="w-full border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring focus:ring-blue-300"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.prenom}
                        />
                        {formik.touched.prenom && formik.errors.prenom && (
                            <p className="text-red-500">{formik.errors.prenom}</p>
                        )}

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="w-full border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring focus:ring-blue-300"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.email}
                        />
                        {formik.touched.email && formik.errors.email && (
                            <p className="text-red-500">{formik.errors.email}</p>
                        )}

                        <input
                            type="password"
                            name="motdepasse"
                            placeholder="Mot de passe"
                            className="w-full border border-gray-300 rounded-lg px-4 py-4 focus:outline-none focus:ring focus:ring-blue-300"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.motdepasse}
                        />
                        {formik.touched.motdepasse && formik.errors.motdepasse && (
                            <p className="text-red-500">{formik.errors.motdepasse}</p>
                        )}

                        <label>Role</label>
                        <select
                            name="Role"
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.Role}
                            className="border p-2 w-full"
                        >
                            <option value="">Selectionnez un role</option>
                            <option value="patient">Patient</option>
                            <option value="dermatologue">Dermatologue</option>
                        </select>
                        {formik.touched.Role && formik.errors.Role && (
                            <p className="text-red-500">{formik.errors.Role}</p>
                        )}

                       <Link to="/Connexion"><button
                            type="submit"
                            className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800"
                        >
                            Créer un compte
                        </button></Link> 
                        <button
                            type="button"
                            className="w-full border border-gray-300 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition"
                        >
                            <img
                                src="src/assets/Diseno-sin-titulo-9.png"
                                className="w-5 h-5"
                                alt="Google"
                            />
                            S'inscrire avec Google
                        </button>
                    </form>
                    <p className="text-sm text-gray-500 mt-6 text-center">
                        vous avez déjà un compte
                        <Link to="/Connexion" className="text-blue-500 hover:underline"> Se connecter</Link>
                    </p>
                </div>
                <div className="hidden md:flex w-1/2 relative bg-gray-200 items-center justify-center">
                    <img src="src/assets/istockphoto-1127255820-612x612.jpg" className="w-full h-full object-cover" alt="illustration" />
                    <div className="absolute bottom-6 left-6 right-6  bg-opacity-50 p-4 rounded-xl text-white">
                        <p className=" text-sm">
                            " DermaScan IA a été un vrai plaisir a utiliser, nous ne pouvons que le recommander. "
                        </p>
                        <p className="mt-3 font-semibold"> BY DJOFANG NGANKOU PATRICK</p>
                    </div>
                </div>
            </div>
        </div>
    )
}