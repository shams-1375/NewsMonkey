import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'
import Spinner from '../Spinner'
import PropTypes from 'prop-types'
import InfiniteScroll from 'react-infinite-scroll-component'


// export class News extends Component {

const News = (props) => {
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [totalResults, setTotalResults] = useState(0)

    // static defaultProps = {
    //     country: 'in',
    //     pageSize: 8,
    //     category: 'general',
    //     totalResults: '0',
    //     q: 'india'
    // }
    // static propTypes = {
    //     country: PropTypes.string,
    //     pageSize: PropTypes.number,
    //     category: PropTypes.string,
    // } this are used for class based components. In function based we define this at the end.  

    const capfirstletter = (string) => {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    // constructor(props) {
    //     super(props);
    //     this.state = {
    //         articles: [],
    //         loading: false,
    //         page: 1,
    //         totalResults: 0
    //     }
    //     document.title = `${this.capfirstletter(props.category)} - NewsMonkey`;
    // }

    const updateNews = async () => {
        const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=5b68049922a94e1e8c3cfa199ffa823c&page=${page}&pagesize=${props.pageSize}&q=${props.q}`;

        // this.setState({ loading: true })

        setLoading(true)
        let data = await fetch(url);
        let parsedData = await data.json()
        console.log(parsedData);
        setArticles(parsedData.articles)
        setTotalResults(parsedData.totalResults)
        setLoading(false)

        // this.setState({
        //     articles: parsedData.articles,
        //     totalResults: parsedData.totalResults,
        //     loading: false
        // })

    }

    useEffect(() => {
        document.title = `${capfirstletter(props.category)} - NewsMonkey`;
        updateNews();
    }, [])

    // async componentDidMount() {
    //     this.updateNews();
    // }

    // handlePrevichange = async()=>{
    //     this.setState({ page: this.state.page - 1});
    //     this.updateNews();
    // }
    // hadleNextchange = async()=>{
    //     this.setState({ page: this.state.page + 1});
    //     this.updateNews();
    // }

    const fetchMoreData = async () => {

        // setState({ page: state.page + 1 })

        const url = `https://newsapi.org/v2/top-headlines?country=${props.country}&category=${props.category}&apiKey=5b68049922a94e1e8c3cfa199ffa823c&page=${page + 1}&pagesize=${props.pageSize}&q=${props.q}`;

        // this.setState({ loading: true });
        setPage(page + 1)
        setLoading(true)
        let data = await fetch(url);
        let parsedData = await data.json()
        console.log(parsedData);
        setArticles(articles.concat(parsedData.articles))
        setTotalResults(parsedData.totalResults)
        setLoading(false)

        // this.setState({
        //     articles: this.state.articles.concat(parsedData.articles),
        //     totalResults: parsedData.totalResults,
        //     loading: false
        // })

    };

    // render() {

    return (
        <>
            <h1 className="text-center" style={{ margin: '35px 0px', marginTop: '90px' }}>News Monkey- Today's Top {capfirstletter(props.category)} Headlines </h1>
            {loading && <Spinner />}
            <InfiniteScroll
                dataLength={articles.length}
                next={fetchMoreData}
                hasMore={articles.length !== totalResults}
                loader={<Spinner />}>
                <div className="container">
                    <div className="row">
                        {articles.map((element, index) => {
                            return <div className="col-md-4 my-3 mb-3" key={element.url ? element.url + index : index}>
                                <NewsItem title={element.title} description={element.description} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
                            </div>
                        })}
                    </div>
                </div>
            </InfiniteScroll>

            {/* <div className="container d-flex justify-content-center">
                    {!this.state.loading && (<button  disabled={this.state.page <= 1} type="button" className="btn btn-dark mx-3" onClick={this.handlePrevichange}>&larr; Previous</button>)}
                    {!this.state.loading && (<button disabled={(this.state.page + 1 > Math.ceil(this.state.totalResults / props.pageSize))} type="button" className="btn btn-dark mx-3" onClick={this.hadleNextchange}>Next &rarr;</button>)}
                </div> */}
        </>
    )

    // }
}
// }

News.defaultProps = {
    country: 'in',
    pageSize: 8,
    category: 'general',
    totalResults: '0',
    q: 'india'
}
News.propTypes = {
    country: PropTypes.string,
    pageSize: PropTypes.number,
    category: PropTypes.string,
}

export default News
