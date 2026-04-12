import type { Metadata } from "next";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "履歷",
  description: "履歷",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        
          <div className = "flex h-full">
          <div className = "bg-white w-[320px] h-full p-4"> {/*左邊*/}


            <div className = "bg-gray-200 w-[80px] h-[80px] rounded-full  overflow-hidden flex justify-center items-center m-auto"> {/*m-auto：margin:auto */}
              <Image src="/F2Ar_fKaUAE4Xq0.jpg" alt="bird" width={80} height={80} />
            </div>


          <div className = "text-center">名字</div>
          <div className = "text-center">簡介</div>

          <div className = "flex gap-2">
            {/* icons, links, images */}
            <div>社群連結</div>
            <div>社群連結</div>
            <div>社群連結</div>
          </div>

          
          
          <link href = "/about">
            <div className = "bg-blue-200 p-[16px] rounded-md">關於我</div>
          </link> 

          <link href = "/hobby">
            <div className = "bg-blue-200 p-[16px] rounded-md">我的興趣</div> {/* rounded-md：圓角程度mid */}
          </link>


          <div className = "bg-blue-200 p-[16px] rounded-md mt-2">設計專案</div>
          <div className = "bg-blue-200 p-[16px] rounded-md mt-2">程式專案</div>

          </div>


          {children}

          <div className = "bg-gray-200 w-full">right</div>
        </div>
      

      
      
      </body>
    </html>
  );
}
