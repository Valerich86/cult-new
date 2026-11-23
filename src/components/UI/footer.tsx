"use client";

import Socials from "./socials";
import { footerText, mastersInfo } from "../../lib/text";
import Decor from "./decor";
import Link from "next/link";
import { font_caption } from "../../lib/fonts";

export default function Footer() {
  return (
    <div
      className="bg-peachy1/20 border-t border-peachy1 x-spacing flex flex-col xl:flex-row text-sm xl:text-sm justify-between relative overflow-hidden"
      aria-label="footer"
    >
      <Decor />
      <div className="w-full xl:w-[30%] xl:h-[60vh] py-10 flex flex-col justify-between">
        <span>© {new Date().getFullYear()} CULT. Все права защищены.</span>
        <pre className="whitespace-pre-wrap sm:text-2xl xl:text-sm">
          {footerText}
        </pre>
      </div>
      {/* соцсети */}
      <div className="w-full xl:w-[30%] h-[50vh] xl:h-[60vh] py-10 flex flex-col justify-between">
        <Socials
          href={`/#cult`}
          name="CULT"
          vk_href="https://vk.link/cult_perm"
          tg_href="https://vk.com/away.php?to=https%3A%2F%2Ft.me%2Fcult_perm"
          phone_href="tel:+79630173055"
          phone="+7(963)017-30-55"
        />
        {mastersInfo.map((m) => (
          <Socials
            key={m.slug}
            name={m.name.split(" ")[0]}
            href={`/masters/${m.slug}`}
            vk_href={m.vk_href || undefined}
            tg_href={m.tg_href || undefined}
            phone_href={m.phone_href || undefined}
            phone={m.phone || undefined}
          />
        ))}

        <div className="flex flex-wrap items-center gap-x-5">
          <span className="sm:text-2xl xl:text-sm">Контакты разработчика:</span>
          {/* <div className="w-30 h-15">
            <ImageBlock src={"/tech/my-logo.png"} alt="Логотип разработчика" shadowLess bgStyle="bg-transparent"/>
          </div> */}
          <Socials tg_href="https://t.me/ryazanovyozh" />
          <a
            href="mailto:slothstudio@mail.ru"
            target="_blank"
            className={`${font_caption.className} link text-peachy2`}
          >
            slothstudio@mail.ru
          </a>
        </div>
        {/* <Link
          href={"/privacy"}
          target="_blank"
          className="link mt-10"
          style={{ fontSize: 14, textDecoration: "underline" }}
        >
          Политика конфиденциальности
        </Link> 
        <span
          onClick={() => window.dispatchEvent(new Event("open-consent"))}
          className="underline link"
          style={{ fontSize: 14 }}
        >
          Настройки cookies
        </span> */}
      </div>

      {/* интерактивная карта */}
      <div className="w-full xl:w-[30%] h-[60vh] py-10 flex flex-col justify-center">
        <iframe
          src="https://yandex.ru/map-widget/v1/?um=constructor%3A4fc762a2faeae833170d060d0b03b5a1474a375acda93739316fc98b5e1522ab&amp;source=constructor"
          width="100%"
          height="418"
          className="rounded-2xl"
        ></iframe>
      </div>
    </div>
  );
}
