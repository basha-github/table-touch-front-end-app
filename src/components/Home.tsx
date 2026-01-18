import axios from "axios";
import { useEffect, useState } from "react";

interface TableImage{
    id:number,
    imageUrl:string
}


export default function Home() {
  const [imgUrl, setImgUrl] = useState("");
  const [userId, setUserId] = useState("");
  
 
  const [allImages, setAllImages] = useState<TableImage[]>([]);

  useEffect(() => {
    const localUserId = localStorage.getItem("id");

    setUserId(localUserId?localUserId:"");
   
    const localImageUrl =localStorage.getItem("imgUrl");

    console.log("localImageUrl....>"+localImageUrl);

    setImgUrl(localImageUrl ? localImageUrl : "");
    
    axios.get("http://localhost:8080/table/touch/image/get/all").then((res) => {
      setAllImages(res.data);
    });
  }, []);

  const activateImage = (imageId:any)=>{
    console.log("HYD..."+imageId)
    axios.get("http://localhost:8080/table/touch/user/active/image/update?userId="+userId+"&imageId="+imageId).then(
        (res)=>{
            console.log(res.data);

             axios.get("http://localhost:8080/table/touch/user/active/image/get/id?userId="+userId)
                            .then(
                                (res)=>{
                                    console.log("image details...."+res.data);
                                     const localImageUrl =res.data;

                                    localStorage.setItem("imgUrl",localImageUrl);  
                                       window.location.reload();
                                }
                            );

           
        }
    );
  }

  return (
    <div>
      <div className="card mb-3">
        <img src={imgUrl} className="card-img-top" alt="..." 
        width="100px"
        height="400px"
        />
        <div className="card-body">
          <h2 className="card-title">Currently Running Sketch on the Table</h2>
        </div>
      </div>

      <div>
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {allImages.map((eachImage) => (
            <div className="col">
              <div className="card">
                <img
                onClick={()=>activateImage(eachImage.id)}
                  src={eachImage.imageUrl}
                  className="card-img-top"
                  alt="..."
                />
                <div className="card-body">
                  <h5 className="card-title">Card title</h5>
                  <p className="card-text">
                    This is a longer card with supporting text below as a
                    natural lead-in to additional content. This content is a
                    little bit longer.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
