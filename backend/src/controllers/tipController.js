import interviewTips from '../data/tips.js';
import logger from '../lib/logger.js';

const getTips = (req, res) => {
	try{
		res.status(200).json({ interviewTips });
	} catch(error) {
		logger.error({error: error}, 'Error fetching tips');
		res.status(500).json({ message: "Error fetching tips" });
	}
};

const filterTipsByTopic = (req, res) => {
        try{
		const { topic } = req.body;
		if (!topic) {
			return res.status(400).json({ message: "Topic is required" });
		}

		const filteredTips = interviewTips.filter(tip =>
			tip.topic.toLowerCase() === topic.toLowerCase().trim()
		);

		res.status(200).json({ filteredTips });
	} catch(error) {
		logger.error({error: error}, 'Error filtering tips');
		res.status(500).json({ message: "Error filtering tips" });
	}
};

const updateVotes = (req, res) => {
        try{
		const { id } = req.params;
		let tip = interviewTips.find(tip => tip.id === parseInt(id));
		if(!tip){
			return res.status(404).json({ message: "No such tip" });
		}

		tip.votes += 1;
		res.status(201).json({ interviewTips });
	} catch(error) {
		logger.error({error: error}, 'Error update tip votes');
		res.status(500).json({ message: "Error update tip votes" });
	}
};

const addTips = (req, res) => {
        try{
		const { topic, content } = req.body;
		if (!topic || !content) {
			return res.status(400).json({ message: "Topic and content are required" });
		}

		const newId = interviewTips.length > 0 ? Math.max(...interviewTips.map(tip => tip.id)) + 1 : 1;

		const newTip = {
			id: newId,
			topic: topic,
			content: content,
			votes: 0
		};

		interviewTips.push(newTip);
		res.status(201).json({ interviewTips });
	} catch(error) {
		logger.error({error: error}, 'Error adding new tip');
		res.status(500).json({ message: "Error adding new tip" });
	}
};

export default { getTips, filterTipsByTopic, updateVotes, addTips }
