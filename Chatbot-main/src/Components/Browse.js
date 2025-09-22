import Header from "./Header";
import Footer from "./Footer";
import Chatboat from "./Chatboat";

const Browse = () => {
  // const [job, setjob] = useState(Card);

  return (
    <>
      <div className="flex w-fit ">
        <Header />
      </div>

      <Chatboat />

      <div className="mt-20">
        <Footer />
      </div>
    </>
  );
};
export default Browse;
