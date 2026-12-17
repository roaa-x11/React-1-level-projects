import { useState } from "react";
import "./ChangeImg.css";

import coraline1 from "./assets/coraline1.jpg";
import coraline2 from "./assets/coraline2.jpg";
import coraline3 from "./assets/coraline3.jpg";
import coraline4 from "./assets/coraline4.jpg";

function ChangeImg() {
  const images = [
    { src: coraline1, alt: "old image" },
    { src: coraline2, alt: "new image" },
    { src: coraline3, alt: "updated image" },
    { src: coraline4, alt: "final image" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  const randomImage = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * images.length);
    } while (randomIndex === currentIndex);
    setCurrentIndex(randomIndex);
  };

  return (
    <div className="ProfilePiccontainer">
      <h1>change image example</h1>
      <img
        src={images[currentIndex].src}
        alt={images[currentIndex].alt}
        className="image"
        onClick={nextImage}
      />
      <div className="buttons">
        <button className="primaryBtn" onClick={prevImage}>
          Previous
        </button>
        <button className="secondaryBtn" onClick={nextImage}>
          Next
        </button>
        <button className="tertiaryBtn" onClick={randomImage}>
          Random
        </button>
      </div>
    </div>
  );
}

export default ChangeImg;

{
  /**
     * 2. مصفوفة الصور

مصفوفة كائنات، لكل صورة src (المصدر) و alt (النص البديل).

3. الحالة useState(0)

تخزّن فهرس الصورة الحالية، وتبدأ من 0 (أول صورة). عند تغيّر الفهرس يُعاد رسم المكوّن بالصورة الجديدة.

4. الدوال الثلاث
nextImage: يزيد الفهرس 1، و % images.length يعيده إلى 0 بعد آخر صورة (تنقّل دائري).
prevImage: ينقص الفهرس 1، وإذا كان 0 ينتقل إلى آخر صورة.
randomImage: يولّد فهرساً عشوائياً بـ Math.floor(Math.random() * images.length)، وحلقة do...while تعيد التوليد إذا كان نفس الفهرس الحالي، حتى لا تتكرر الصورة نفسها.
5. الصيغة prevIndex =>

نمرّر دالة إلى setCurrentIndex تستلم القيمة السابقة، وهذا يضمن حساباً صحيحاً دائماً.

6. JSX
images[currentIndex].src: يعرض الصورة الحالية.
الجديد في هذه النسخة: onClick={nextImage} على الصورة نفسها، فالنقر على الصورة ينقل إلى التالية.
كل زر له className مختلف (primaryBtn، secondaryBtn، tertiaryBtn) لتنسيق كل زر بلون مختلف في ملف CSS.
     */
}
