// "use client";
// import { useState, FormEvent } from "react";
// import Alert from "@/components/ui/Alert";

// export default function Home() {
//   const [message, setMessage] = useState<string | null>(null);
//   const [alertType, setAlertType] = useState<string | null>(null);
//   // const [file, setFile] = useState<File | null>(null);
//   const [files, setFiles] = useState<FileList | null>(null);

//   const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     // if (!file) {
//     //   setMessage("Please select a file to upload");
//     //   setAlertType("error");
//     //   return;
//     // }

//     if (!files || files.length === 0) {
//       setMessage("Please select a file to upload");
//       setAlertType("error");
//       return;
//     }

//     const formData = new FormData();
//     for (let i = 0; i < files.length; i++) {
//       formData.append("photos", files[i]);
//     }
//     try {
//       const response = await fetch(
//         `${process.env.NEXT_PUBLIC_NODE_API_SERVER}/photo/resize`,
//         {
//           method: "POST",
//           body: formData,
//         }
//       );
//       // const data = await response.json();
//       const blob = await response.blob();

//       if (response.ok) {
//         setMessage("Photo resized successfully");
//         setAlertType("success");

//         // Create a temporary URL for the blob
//         const url = URL.createObjectURL(blob);

//         // Create a temporary anchor tag
//         const a = document.createElement("a");
//         a.href = url;
//         a.download = "photos.zip";
//         document.body.appendChild(a);

//         // Programmatically click the anchor tag
//         a.click();

//         // Clean up the temporary URL and element
//         document.body.removeChild(a);
//         URL.revokeObjectURL(url);
//       } else {
//         throw new Error("Image process failed !");
//       }
//     } catch (e: unknown) {
//       if (e instanceof Error) {
//         setMessage(e.message);
//         setAlertType("error");
//         console.error(`error: ${e.message}`);
//       } else {
//         // Handle cases where the error is not an `Error` instance.
//         setMessage("An unknown error occurred:");
//         setAlertType("error");
//         console.error("An unknown error occurred:", e);
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background">

//  <Header />

//       <div className="container">
//         {message && (
//           <Alert
//             message={message}
//             variant={alertType}
//             closable={true}
//             className="mb-2"
//             onClose={() => setMessage(null)}
//           />
//         )}
//         <div className="flex flex-col md:flex-row">
//           <div className="w-full">
//             <form onSubmit={handleSubmit}>
//               {/* <input
//                 type="file"
//                 name="image"
//                 accept="image/*"
//                 onChange={(e) => setFile(e.target.files?.[0] || null)}
//               /> */}

//               <input
//                 type="file"
//                 name="photos"
//                 multiple
//                 onChange={(e) => setFiles(e.target.files)}
//               />
//               <button type="submit">Submit</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import AppHeader from "@/components/app-header";
import HeroSection from "@/components/hero-section";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader />
      <HeroSection />
      <main className="p-4 sm:p-6 lg:p-8"></main>
    </div>
  );
}
