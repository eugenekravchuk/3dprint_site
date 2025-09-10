import React, { useState } from "react";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";

interface PopupProps {
  togglePopup: () => void;
}

const Popup: React.FC<PopupProps> = ({ togglePopup }) => {
  const [isEmailSent, setIsEmailSent] = useState(false);
  const [orderButton, setOrderButton] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    comments: "",
  });

  const [errors, setErrors] = useState({
    name: false,
    phone: false,
    email: false,
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: false,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = validateForm();
    if (isValid) {
      sendEmail();
    }
  };

  const validateForm = () => {
    const newErrors = {
      name: formData.name.trim() === "",
      phone: formData.phone.trim() === "",
      email: formData.email.trim() === "",
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error);
  };

  const sendEmail = () => {
    const serviceID = "service_8qxq1x5";
    const templateID = "template_xcd5yi4";
    const userID = "sAn6LrR7AYY27lWoM";

    const templateParams = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      comment: formData.comments,
    };

    setOrderButton(true);

    emailjs
      .send(serviceID, templateID, templateParams, userID)
      .then((_) => {
        setIsEmailSent(true);
      })
      .catch((_) => {
        toast.error("Виникла помилка, спробуйте ще раз");
        setOrderButton(false);
      });
  };

  return (
    <>
      <ToastContainer />
      {isEmailSent ? (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-sm shadow-lg text-center">
            <div className="text-green-500 mb-4">✔</div>
            <h3 className="text-xl font-semibold">
              Дякуємо, скоро з вами зв'яжеться консультант
            </h3>
            <button
              onClick={togglePopup}
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition duration-300"
            >
              Закрити
            </button>
          </div>
        </div>
      ) : (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-[90%] max-w-lg shadow-lg relative">
            <button
              onClick={togglePopup}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✖
            </button>
            <h2 className="text-2xl font-semibold">Замовлення друку</h2>
            <p className="mb-4 text-gray-400">
              *Консультація є абсолютно безкоштовною
            </p>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Ім'я<span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  className={`w-full border rounded px-3 py-2 ${
                    errors.name ? "border-red-500" : ""
                  }`}
                  placeholder="Введіть ім'я"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    Це поле обов'язкове.
                  </p>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Телефон<span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  className={`w-full border rounded px-3 py-2 ${
                    errors.phone ? "border-red-500" : ""
                  }`}
                  placeholder="Введіть телефон"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">
                    Це поле обов'язкове.
                  </p>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Електронна пошта<span className="text-red-600">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  className={`w-full border rounded px-3 py-2 ${
                    errors.email ? "border-red-500" : ""
                  }`}
                  placeholder="Введіть email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">
                    Це поле обов'язкове.
                  </p>
                )}
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 font-medium mb-2">
                  Коментарі
                </label>
                <textarea
                  name="comments"
                  className="w-full border rounded px-3 py-2 resize-none"
                  placeholder="Введіть ваші коментарі"
                  value={formData.comments}
                  onChange={handleInputChange}
                  rows={4}
                />
              </div>
              <button
                type="submit"
                className={`w-full font-semibold py-2 rounded transition duration-300 ${
                  orderButton
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-3dblue text-white hover:bg-blue-600"
                }`}
                disabled={orderButton}
              >
                Замовити
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Popup;
