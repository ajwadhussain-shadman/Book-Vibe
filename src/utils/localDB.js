const getALlReadListFromLocalDB=()=>{
    const allReadList=localStorage.getItem("storedBooks");
    if(allReadList) return JSON.parse(allReadList);
    return [];
}

const addReadListToLocalDB=(book)=>{
    const allBooks=getALlReadListFromLocalDB();
    const isAlreadyExist=allBooks.find((bk)=>bk.bookID===book.bookID);
   if(!isAlreadyExist){
    allBooks.push(book);
    localStorage.setItem("storedBooks",JSON.stringify(allBooks))
   }
}
export {getALlReadListFromLocalDB,addReadListToLocalDB};