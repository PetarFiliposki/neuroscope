import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { fetchTopics } from "../services/api";
import type { Topic } from "../types";

function Topics() {
    const [topics, setTopics] = useState<Topic[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const topicsPerPage = 12;

    useEffect(() => {
        fetchTopics()
            .then((data) => setTopics(data))
            .catch(() => setError("Failed to load topics"))
            .finally(() => setLoading(false));
    }, []);

    const filteredTopics = topics.filter((topic) =>
        `${topic.topic_name} ${topic.keywords}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    const totalPages = Math.ceil(
        filteredTopics.length / topicsPerPage
    );

    const startIndex = (currentPage - 1) * topicsPerPage;

    const displayedTopics = filteredTopics.slice(
        startIndex,
        startIndex + topicsPerPage
    );

    if (loading) return <p>Loading topics...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="topics-page">
            <div className="topics-header">
                <div>
                    <h1>Topics</h1>
                    <p>Explore discovered topics and their semantic keywords.</p>
                </div>

                <div className="topics-count">
                    {filteredTopics.length} topics found
                </div>
            </div>

            <div className="topics-search">
                <Search size={20} />
                <input
                    type="text"
                    placeholder="Search topics or keywords..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                />
            </div>

            <div className="topics-grid">
                {displayedTopics.map((topic) => (
                    <div className="topic-card" key={topic.cluster}>
                        <div className="topic-card-header">
                            <span className="topic-id">
                                Topic #{topic.cluster}
                            </span>

                            <span className="article-count">
                                {topic.articles_count} articles
                            </span>
                        </div>

                        <h3>{topic.topic_name}</h3>

                        <div className="topic-keywords">
                            {topic.keywords
                                .split(",")
                                .slice(0, 8)
                                .map((keyword, index) => (
                                    <span key={index} className="keyword">
                                        {keyword.trim()}
                                    </span>
                                ))}
                        </div>
                    </div>
                ))}
            </div>

            {filteredTopics.length === 0 && (
                <p className="no-topics">No topics found.</p>
            )}

            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        Previous
                    </button>

                    <span>
                        Page {currentPage} of {totalPages}
                    </span>

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
}

export default Topics;
