import { useContext, useState } from "react";
import { GlobalContext } from "../../../context/Context";
import ReadList from "../../../component/readList/ReadList";
import WishList from "../../../component/wishList/WishList";

const SelectedCard = () => {

    const {listBook, setListBook, wishList} = useContext(GlobalContext)

    const [activeTab, setActiveTab] = useState('read');

    const displayBook = activeTab === 'read' ? listBook : wishList;


    const [sortBy, setSortBy] = useState('default')

    // Sorting Logic
    const sortedBooks = [...displayBook].sort((a, b) => {

        if (sortBy === 'rating') {
            return Number(b.rating) - Number(a.rating);
        }

        if (sortBy === 'title') {
            return a.title.localeCompare(b.title);
        }

        return 0;
    });

    return (
        <div>
            <div className="flex justify-center my-5">

                <select
                    className="select select-bordered"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="default">Default Order</option>
                    <option value="rating">Rating: High to Low</option>
                    <option value="title">Title: A to Z</option>
                </select>

            </div>

            {/* name of each tab group should be unique */}
            <div className="tabs tabs-border my-10 space-x-6">

                <button onClick={() => setActiveTab('read')}
                    className={`tab ${activeTab === 'read' ? 'tab-active' : ''}`}>
                     Read Books {listBook.length}
                </button>
                
                <button onClick={() => setActiveTab('wish')}
                    className={`tab ${activeTab === 'wish' ? 'tab-active' : ''}`}>
                    Wishlist Books {wishList.length}
                </button>

            </div>

            {activeTab === 'read' && <ReadList listBook={sortedBooks} setListBook={setListBook}></ReadList>}

            {activeTab === 'wish' && <WishList wishList={ wishList}></WishList>}

        </div>
    )
};

export default SelectedCard;