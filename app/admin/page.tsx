



// export default function HomePage() {
//   return (
//     <Layout>
//       <h1 className="text-3xl font-bold text-center  items-center justify-center m-5">Wlcome to Admin Panel</h1>
//       <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque maxime itaque maiores suscipit alias accusamus pariatur cum, quia ut dolorum sit exercitationem excepturi molestiae repellendus libero beatae distinctio ipsum illum nobis. Voluptate illum totam ad saepe magnam ducimus non repellendus. Magni veritatis hic vitae nihil in saepe, itaque soluta iure reprehenderit voluptatem id tenetur cupiditate aspernatur dolorem cum adipisci suscipit repellendus officiis velit consequatur. Sed eum eligendi sit magnam deleniti ad neque repudiandae officiis corporis in. Non consequatur culpa officia tempora! A fuga architecto, explicabo laudantium voluptate magni quam voluptatem ipsam consectetur dolor ipsum vero, magnam molestiae facilis voluptas nisi odit dolorem, accusantium aut mollitia? Libero sapiente quo dolorum natus. Dolor deserunt fugit ea quisquam ipsum labore, ducimus perspiciatis totam quia dolore enim corporis rem dolores. At deleniti commodi error animi sed unde distinctio. Voluptate numquam in adipisci officia voluptatum. Itaque animi possimus hic quas iste nisi recusandae asperiores saepe exercitationem. Obcaecati repudiandae aliquid ipsam dolor adipisci nemo magni perspiciatis labore ab beatae, rem autem vel non maxime, delectus voluptatum? Dolorum sed ex laudantium inventore porro aperiam ipsam rem cupiditate ea sunt, praesentium doloremque dicta aspernatur quod! Harum numquam aperiam nemo ratione expedita aliquam, voluptates iste vitae accusantium odio sed.</p>
//     </Layout>
//   );
// }

'use client'

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Layout from "@/components/admin/layout";

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    const token = document.cookie.includes("accessToken");

    if (!token) {
      router.push("/login");
    }
  }, []);

  return <div>
       <Layout>
//       <h1 className="text-3xl font-bold text-center  items-center justify-center m-5">Wlcome to Admin Panel</h1>
//       <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque maxime itaque maiores suscipit alias accusamus pariatur cum, quia ut dolorum sit exercitationem excepturi molestiae repellendus libero beatae distinctio ipsum illum nobis. Voluptate illum totam ad saepe magnam ducimus non repellendus. Magni veritatis hic vitae nihil in saepe, itaque soluta iure reprehenderit voluptatem id tenetur cupiditate aspernatur dolorem cum adipisci suscipit repellendus officiis velit consequatur. Sed eum eligendi sit magnam deleniti ad neque repudiandae officiis corporis in. Non consequatur culpa officia tempora! A fuga architecto, explicabo laudantium voluptate magni quam voluptatem ipsam consectetur dolor ipsum vero, magnam molestiae facilis voluptas nisi odit dolorem, accusantium aut mollitia? Libero sapiente quo dolorum natus. Dolor deserunt fugit ea quisquam ipsum labore, ducimus perspiciatis totam quia dolore enim corporis rem dolores. At deleniti commodi error animi sed unde distinctio. Voluptate numquam in adipisci officia voluptatum. Itaque animi possimus hic quas iste nisi recusandae asperiores saepe exercitationem. Obcaecati repudiandae aliquid ipsam dolor adipisci nemo magni perspiciatis labore ab beatae, rem autem vel non maxime, delectus voluptatum? Dolorum sed ex laudantium inventore porro aperiam ipsam rem cupiditate ea sunt, praesentium doloremque dicta aspernatur quod! Harum numquam aperiam nemo ratione expedita aliquam, voluptates iste vitae accusantium odio sed.</p>
//     </Layout>
  </div>;
}