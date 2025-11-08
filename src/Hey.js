import {Component} from "react";
class Hey extends Component {
	constructor() {
		super();
		this.state = {
			massage: "Hey visiter"
		}
	}
	changeMassage() {
		this.setState({massage: "Thank you form submit"})
	}
	render() {
		const {name, children} = this.props;
		const {massage} = this.state;
		return(<div>

			<h1>{massage}</h1>
			<button onClick={() => this.changeMassage()}>submit</button>
		</div>)
	}
}

export default Hey;