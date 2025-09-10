import InstagramIcon from "../icons/InstagramIcon";
import TelegramIcon from "../icons/TelegramIcon";
import TikTokIcon from "../icons/TikTokIcon";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 px-8 py-12">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-medium mb-8">Контакти</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-xl mb-2">Телефон:</h3>
              <div className="space-y-1">
                <p>(050)-527-38-27</p>
                <p>(096)-130-92-70</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl mb-2">Пошта:</h3>
              <a
                href="mailto:david.3dfabrica@gmail.com"
                className="hover:text-blue-400 transition-colors"
              >
                printertech3d@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl mb-4">Соцмережі</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/printech3d.ua?igsh=MWR6Mm96amk5b3dkbQ=="
                className="hover:text-pink-500 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>

              <a
                href="https://t.me/printech3D"
                className="hover:text-blue-400 transition-colors"
                aria-label="Telegram"
              >
                <TelegramIcon />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61573160755159"
                className="hover:text-blue-600 transition-colors"
                aria-label="Facebook"
              >
                <div className="bg-blue-600 p-2 rounded-lg">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </div>
              </a>

              <a
                href="https://www.tiktok.com/@printech3d.ua?_t=ZM-8taK0GOSNXC&_r=1"
                className="hover:text-blue-400 transition-colors"
                aria-label="Tiktok"
              >
                <TikTokIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-4 border-t border-gray-700 text-sm text-gray-500">
          <p>©2024 Printech3D</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
