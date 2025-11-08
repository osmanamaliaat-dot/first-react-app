import {Component} from "react";
class Counter extends Component {
	constructor(props) {
		super(props);
		this.state = {
			count: 0
		}
		this.increase5 = this.increase5.bind(this);
	}
	increase = () => {
		this.setState((prevState) => ({count: prevState.count + 1}), () => console.log('hi'))
	}
	increase5() {
		for(let i = 0; i < 5; i++)
			this.increase();
	}
	render() {
		const {count} = this.state;
		return (<div>
			<h1>count - {count}</h1>
			<button onClick={this.increase}>count 1</button>
			<button onClick={this.increase5}>count 5</button>
		</div>);
	}
}

export default Counter;