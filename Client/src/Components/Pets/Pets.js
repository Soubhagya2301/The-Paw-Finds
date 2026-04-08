import React, { useEffect, useState } from "react";
import PetsViewer from "./PetsViewer";
import { useAuthContext } from "../../hooks/UseAuthContext";

// Fallback list: dogs with provided images and Indian pet names
const demoPets = [
  {
    name: "Sheru",
    type: "Dog",
    age: "10 months",
    area: "Bangalore, KA",
    updatedAt: "2026-03-18T10:00:00.000Z",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHQbrbjlAV8XUdtGZvQ_oUjvORHeir9LVTbQ&s",
    amount: 2600
  },
  {
    name: "Moti",
    type: "Dog",
    age: "1 year",
    area: "Delhi, DL",
    updatedAt: "2026-03-16T09:00:00.000Z",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz3fH2Tq5Dg82QW-W4XujyM7sp-LCaRP3a3A&s",
    amount: 2400
  },
  {
    name: "Golu",
    type: "Dog",
    age: "6 months",
    area: "Chennai, TN",
    updatedAt: "2026-03-11T08:30:00.000Z",
    imageUrl: "https://rottweiller.org/wp-content/uploads/2026/03/blogpro1.png",
    amount: 2200
  },
  {
    name: "Raja",
    type: "Dog",
    age: "9 months",
    area: "Kolkata, WB",
    updatedAt: "2026-03-10T10:30:00.000Z",
    imageUrl: "https://rottweiller.org/wp-content/uploads/2026/03/blogpro3.png",
    amount: 2500
  },
  {
    name: "Buddy",
    type: "Dog",
    age: "5 months",
    area: "Ahmedabad, GJ",
    updatedAt: "2026-03-17T11:00:00.000Z",
    imageUrl: "https://img1.wsimg.com/isteam/ip/c1579608-41e2-4b46-a228-9d774739516b/labrador-puppies_for_sale.jpg/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:400,cg:true",
    amount: 2300
  },
  {
    name: "Chintu",
    type: "Dog",
    age: "7 months",
    area: "Lucknow, UP",
    updatedAt: "2026-03-09T09:30:00.000Z",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrgnJeGXJqBXCh1jfYL-eATfJ0MQTLbSoz9w&s",
    amount: 2450
  },
  {
    name: "Laika",
    type: "Dog",
    age: "8 weeks",
    area: "Chandigarh, CH",
    updatedAt: "2026-03-08T14:00:00.000Z",
    imageUrl: "https://media.istockphoto.com/id/2174164718/photo/german-shepherd-puppy-at-the-park-on-green-grass-and-sunny-day-playful-8-week-old-puppy.jpg?s=612x612&w=0&k=20&c=M4kr0QHn9_F5V02jfyTUPrldWW1kQ48C58RvxnhWMR8=",
    amount: 2550
  },
  {
    name: "Puchka",
    type: "Dog",
    age: "11 months",
    area: "Surat, GJ",
    updatedAt: "2026-03-07T10:15:00.000Z",
    imageUrl: "https://a-z-animals.com/media/2022/07/pugs.jpg",
    amount: 2100
  },
  {
    name: "Gappu",
    type: "Dog",
    age: "9 months",
    area: "Bhopal, MP",
    updatedAt: "2026-03-06T16:45:00.000Z",
    imageUrl: "https://media.istockphoto.com/id/2164437899/photo/portrait-of-black-pug-eating-grass.jpg?s=612x612&w=0&k=20&c=uap8w-SeavFWWPzLPMzRVqWwyX1xGlTj-n3d9Rq6q5s=",
    amount: 2050
  },
  {
    name: "Chiku",
    type: "Cat",
    age: "7 months",
    area: "Mumbai, MH",
    updatedAt: "2026-03-15T09:00:00.000Z",
    imageUrl: "https://www.puppiezo.com/wp-content/uploads/2025/03/PERSIAN-CAT-1.jpg",
    amount: 1900
  },
  {
    name: "Mishti",
    type: "Cat",
    age: "5 months",
    area: "Delhi, DL",
    updatedAt: "2026-03-14T11:30:00.000Z",
    imageUrl: "https://persiancatcorner.com/wp-content/uploads/2018/09/Cute-Persian-Kitten-e1537133479384.jpg",
    amount: 1800
  },
  {
    name: "Ladoo",
    type: "Cat",
    age: "4 months",
    area: "Jaipur, RJ",
    updatedAt: "2026-03-13T10:15:00.000Z",
    imageUrl: "https://www.marthastewart.com/thmb/s20bV7_a7M5W3SzFVZqaozD5Uws=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ms-orange-kitten-27759b1a32fc44f895ce288f4ea19a2f.jpg",
    amount: 1750
  },
  {
    name: "Snowy",
    type: "Rabbit",
    age: "6 months",
    area: "Bengaluru, KA",
    updatedAt: "2026-03-12T09:00:00.000Z",
    imageUrl: "https://cdn.creatures.com/fef/325/eb3/9401a.jpeg",
    amount: 900
  },
  {
    name: "Mithu",
    type: "Rabbit",
    age: "7 months",
    area: "Pune, MH",
    updatedAt: "2026-03-11T11:20:00.000Z",
    imageUrl: "https://everbreed.com/wp-content/uploads/2025/04/1-12.jpg",
    amount: 950
  },
  {
    name: "Chintu",
    type: "Rabbit",
    age: "5 months",
    area: "Chennai, TN",
    updatedAt: "2026-03-10T15:30:00.000Z",
    imageUrl: "https://pet-health-content-media.chewy.com/wp-content/uploads/2025/11/11020703/what-do-rabbits-eat-1024x683.jpg",
    amount: 880
  },
  {
    name: "Puffy",
    type: "Rabbit",
    age: "8 months",
    area: "Jaipur, RJ",
    updatedAt: "2026-03-09T17:45:00.000Z",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpoewaumc2I8N1bFnTEA_IEaEtmCwnwx44MQ&s",
    amount: 1020
  },
  {
    name: "Mithun",
    type: "Bird",
    age: "9 months",
    area: "Mumbai, MH",
    updatedAt: "2026-03-15T08:00:00.000Z",
    imageUrl: "https://d2zp5xs5cp8zlg.cloudfront.net/image-43761-800.jpg",
    amount: 950
  },
  {
    name: "Ginni",
    type: "Bird",
    age: "7 months",
    area: "Delhi, DL",
    updatedAt: "2026-03-14T10:30:00.000Z",
    imageUrl: "https://happypetproduction.s3.ap-south-1.amazonaws.com/public_assets/bird-module/conure.webp",
    amount: 920
  },
  {
    name: "Pari",
    type: "Bird",
    age: "6 months",
    area: "Pune, MH",
    updatedAt: "2026-03-13T09:45:00.000Z",
    imageUrl: "https://cdn.shopify.com/s/files/1/0565/8021/0861/files/alexandrine-parakeet.jpg?v=1747130830",
    amount: 980
  },
  {
    name: "Chikki",
    type: "Bird",
    age: "5 months",
    area: "Jaipur, RJ",
    updatedAt: "2026-03-12T12:15:00.000Z",
    imageUrl: "https://www.shutterstock.com/shutterstock/videos/12856934/thumb/1.jpg?ip=x480",
    amount: 900
  },
  {
    name: "Nimboo",
    type: "Bird",
    age: "4 months",
    area: "Kolkata, WB",
    updatedAt: "2026-03-11T16:20:00.000Z",
    imageUrl: "https://thumbs.dreamstime.com/b/white-parrot-cockatiel-sits-tree-branch-beautiful-colors-close-up-high-quality-photo-241137141.jpg",
    amount: 870
  },
  {
    name: "Jalebi",
    type: "Fish",
    age: "3 months",
    area: "Ahmedabad, GJ",
    updatedAt: "2026-03-10T12:00:00.000Z",
    imageUrl: "https://static.wixstatic.com/media/3fae33_b4e64beea88142ab8d2106489c70405d~mv2.png/v1/fill/w_640,h_400,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/3fae33_b4e64beea88142ab8d2106489c70405d~mv2.png",
    amount: 600
  },
  {
    name: "Neon",
    type: "Fish",
    age: "2 months",
    area: "Mumbai, MH",
    updatedAt: "2026-03-09T14:30:00.000Z",
    imageUrl: "https://www.thesprucepets.com/thmb/V7pSiKemhxczBUwfiHh9aEyWUGk=/1998x0/filters:no_upscale():strip_icc()/JakraphanInchukul-5c3f93b846e0fb0001fe3ebf.jpg",
    amount: 550
  },
  {
    name: "Pearl",
    type: "Fish",
    age: "4 months",
    area: "Chennai, TN",
    updatedAt: "2026-03-08T10:45:00.000Z",
    imageUrl: "https://media.istockphoto.com/id/1058824986/photo/animals.jpg?s=612x612&w=0&k=20&c=UxewBNJY_fqyJjU9jAhYBATdABaNeB4jdAyWGJ-BO3I=",
    amount: 620
  },
  {
    name: "Goldie",
    type: "Fish",
    age: "5 months",
    area: "Delhi, DL",
    updatedAt: "2026-03-07T16:10:00.000Z",
    imageUrl: "https://coburgaquarium.com.au/cdn/shop/products/RedOranda_bb64239d-4cf4-45ad-accf-53f9e35cff32_large.jpg?v=1593742013",
    amount: 700
  },
  {
    name: "Panda",
    type: "Fish",
    age: "6 months",
    area: "Pune, MH",
    updatedAt: "2026-03-06T09:50:00.000Z",
    imageUrl: "https://www.learnaboutnature.com/wp-content/uploads/Oranda-Goldfish-1024x688.jpg",
    amount: 720
  },
  {
    name: "Tricolor",
    type: "Fish",
    age: "3 months",
    area: "Hyderabad, TS",
    updatedAt: "2026-03-05T18:20:00.000Z",
    imageUrl: "http://garageaquatics.com/cdn/shop/files/473754457_3041209022693731_7303643871161807375_n.jpg?v=1741115797",
    amount: 640
  },
  {
    name: "Panda Koi",
    type: "Fish",
    age: "7 months",
    area: "Kolkata, WB",
    updatedAt: "2026-03-04T13:00:00.000Z",
    imageUrl: "https://vincenzosaquatics.com.au/cdn/shop/products/OrandaPanda_1080x.png?v=1695748083",
    amount: 800
  },
  {
    name: "Widow",
    type: "Fish",
    age: "5 months",
    area: "Jaipur, RJ",
    updatedAt: "2026-03-03T11:15:00.000Z",
    imageUrl: "https://5.imimg.com/data5/ANDROID/Default/2023/8/336264108/YJ/NP/JX/110578682/product-jpeg.jpg",
    amount: 580
  },
  {
    name: "Angel",
    type: "Fish",
    age: "6 months",
    area: "Bangalore, KA",
    updatedAt: "2026-03-02T10:40:00.000Z",
    imageUrl: "http://www.liveaquaria.com/cdn/shop/files/lg66076BicolorAngelfish.jpg?v=1763857584",
    amount: 760
  },
  {
    name: "Pleco",
    type: "Fish",
    age: "1 year",
    area: "Lucknow, UP",
    updatedAt: "2026-03-01T09:25:00.000Z",
    imageUrl: "https://liveaquaponics.com/cdn/shop/products/GiantCommonPleco11-3-22_1600x.jpg?v=1667507297",
    amount: 850
  },
  {
    name: "Koi",
    type: "Fish",
    age: "1.5 years",
    area: "Chandigarh, CH",
    updatedAt: "2026-02-29T08:55:00.000Z",
    imageUrl: "http://www.livingwateraeration.com/cdn/shop/articles/img-1718114808567.jpg?v=1718115224",
    amount: 900
  },
  {
    name: "Lal",
    type: "Fish",
    age: "10 months",
    area: "Indore, MP",
    updatedAt: "2026-02-28T09:10:00.000Z",
    imageUrl: "https://5.imimg.com/data5/ANDROID/Default/2021/12/XI/OD/LN/112028672/product-jpeg.jpg",
    amount: 780
  },
  {
    name: "Chhotu",
    type: "Other",
    age: "5 months",
    area: "Mumbai, MH",
    updatedAt: "2026-02-27T10:00:00.000Z",
    imageUrl: "http://supertails.com/cdn/shop/articles/360_f_681163919_71bp2aiyziip3l4j5mbphdxtipdtm2zh_e2c1dbbd-e3b0-4c7d-bc09-1ebff39513ef.jpg?v=1747293323",
    amount: 500
  },
  {
    name: "Nibble",
    type: "Other",
    age: "6 months",
    area: "Delhi, DL",
    updatedAt: "2026-02-26T11:30:00.000Z",
    imageUrl: "http://supertails.com/cdn/shop/articles/istockphoto-1137633429-612x612_e86bf69c-7884-4bf6-aedb-72581ce70fd4.jpg?v=1745154141",
    amount: 520
  },
  {
    name: "Tofu",
    type: "Other",
    age: "7 months",
    area: "Pune, MH",
    updatedAt: "2026-02-25T12:45:00.000Z",
    imageUrl: "https://rodentkingdom.com/wp-content/uploads/2025/03/Roborovski-hamster-1.jpg",
    amount: 540
  },
  {
    name: "Momo",
    type: "Other",
    age: "4 months",
    area: "Hyderabad, TS",
    updatedAt: "2026-02-24T15:20:00.000Z",
    imageUrl: "https://cdn.salla.sa/XGQz/6274553d-07cc-4e7a-a055-12b8b6a82d11-1000x752.21238938053-8P7DdIRirMVw0TUKCNmno6sX0lYoYo5dRDG166PF.jpg",
    amount: 510
  },
  {
    name: "Gauri",
    type: "Other",
    age: "2 years",
    area: "Bengaluru, KA",
    updatedAt: "2026-02-23T10:10:00.000Z",
    imageUrl: "https://www.petsfolio.com/in/wp-content/uploads/2025/03/Sheltering-Punganur-Cows-in-Rainy-Season-Best-Practices-min.png",
    amount: 3200
  },
  {
    name: "Kamdhenu",
    type: "Other",
    age: "3 years",
    area: "Ahmedabad, GJ",
    updatedAt: "2026-02-22T11:40:00.000Z",
    imageUrl: "https://healthacation.com/wp-content/uploads/2020/06/Punganur-Cattle01.jpg",
    amount: 3500
  },
  {
    name: "Surabhi",
    type: "Other",
    age: "2.5 years",
    area: "Lucknow, UP",
    updatedAt: "2026-02-21T12:50:00.000Z",
    imageUrl: "https://img1.exportersindia.com/product_images/bc-full/2020/12/7094371/punganur-cow-1607494167-5557827.jpeg",
    amount: 3300
  },
  {
    name: "Laxmi",
    type: "Other",
    age: "3.5 years",
    area: "Bhopal, MP",
    updatedAt: "2026-02-20T14:15:00.000Z",
    imageUrl: "https://hindi.cdn.zeenews.com/hindi/sites/default/files/styles/zm_700x400/public/2024/07/30/3094864-photo-save-72.png?itok=bTos3OTq",
    amount: 3400
  }
];

const Pets = () => {
  const [filter, setFilter] = useState("all");
  const [petsData, setPetsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuthContext();

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/allPets`, {
          // Public endpoint; token optional.
        });
        if (!response.ok) {
          throw new Error('Failed to fetch pets data');
        }
        const data = await response.json();
        console.log(data)
        setPetsData(data);
        setError(null);
      } catch (error) {
        console.error(error);
        setError('An error occurred while fetching the data');
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, [user]);

  const applyFilter = (list) =>
    list.filter((pet) => (filter === "all" ? true : pet.type === filter));

  // Merge live data with demo list so the catalog isn't empty if backend is sparse.
  const mergedPets = [...petsData];
  demoPets.forEach((demo) => {
    const exists = mergedPets.some(
      (p) => p.name === demo.name && p.type === demo.type
    );
    if (!exists) mergedPets.push(demo);
  });

  const finalPets = applyFilter(mergedPets);

  return (
    <>
      <div className="filter-selection">
        <select
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">All Pets</option>
          <option value="Dog">Dogs</option>
          <option value="Cat">Cats</option>
          <option value="Rabbit">Rabbits</option>
          <option value="Bird">Birds</option>
          <option value="Fish">Fish</option>
          <option value="Other">Other</option>
        </select>
      </div>
      <div className="pet-container">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="error-message">{error}</p>
        ) : finalPets.length > 0 ? (
          finalPets.map((petDetail, index) => (
            <PetsViewer pet={petDetail} key={index} />
          ))
        ) : (
          <p className="oops-msg">Oops!... No pets available</p>
        )}
      </div>
    </>
  );
};

export default Pets;
