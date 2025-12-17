const { PrismaClient } = require('@prisma/client');

const prisma= new PrismaClient();

async function main(){
    console.log("connectiing!!!");

    //write
    const newBook= await prisma.book.create({
        data: {
          title: "xyz",
          author: "123",
          price: 10000,
        },
    });

    //read
    const allBooks= await prisma.book.findMany();
    console.log("all books:", allBooks);

}

main()
  .catch((e)=>{
    console.error("error:", e);
  })
  .finally(async()=>{
    await prisma.$disconnect();
  });