import {Component} from "react";
import Child from "./Child";
class Parent extends Component {
	constructor(props) {
		super(props);
		this.state = {
			massage: "hey parent"
		}
	}
	clickHandler = childMessage => {
		this.setState({massage: `welcome parent, this great ${childMessage}`})
	}
	render() {
		const {massage} = this.state;
		return (<div>
			<h1>{massage}</h1>
			<Child onClick={this.clickHandler} />
		</div>)
	}
}

export default Parent;