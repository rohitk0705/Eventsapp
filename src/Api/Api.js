const BASE_URL =
	"https://script.google.com/macros/s/AKfycbyfpKyfRwVh5bthSRyheAuZywVYpdb1v33uzNLrkbMtWijI1Xl2wgDgnV_cZ6HthvMM/exec";

export const API_NOT_CONFIGURED_MESSAGE =
	"API base URL is missing. Update src/Api/Api.js with a valid endpoint.";

export const isApiConfigured =
	typeof BASE_URL === "string" && /^https?:\/\//i.test(BASE_URL);

const NETWORK_ERROR_MESSAGE = "Unable to reach server. Please try again.";
const APPS_SCRIPT_NO_RETURN_TEXT = "The script completed but did not return anything.";

const toQueryString = (params = {}) =>
	Object.entries(params)
		.filter(([, value]) => value !== undefined && value !== null && value !== "")
		.map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
		.join("&");

const buildUrl = (action, params = {}) => {
	const query = toQueryString({ action, ...params });
	return query ? `${BASE_URL}?${query}` : BASE_URL;
};

const parseJsonSafely = async (response) => {
	const raw = await response.text();
	const trimmed = raw?.trim?.() || "";

	if (/^<!doctype html/i.test(trimmed) || /^<html/i.test(trimmed)) {
		return {
			isHtml: true,
			message: raw,
		};
	}

	if (!raw) {
		return {};
	}

	try {
		return JSON.parse(raw);
	} catch {
		return { message: raw };
	}
};

const assertApiConfigured = () => {
	if (!isApiConfigured) {
		throw new Error(API_NOT_CONFIGURED_MESSAGE);
	}
};

const requestApi = async ({ action, method = "GET", params = {}, body }) => {
	assertApiConfigured();

	const isGet = method.toUpperCase() === "GET";
	const url = isGet ? buildUrl(action, params) : BASE_URL;
	const requestBody = isGet
		? undefined
		: JSON.stringify({
			type: action,
			...(body ?? {}),
		  });

	const response = await fetch(url, {
		method,
		headers: isGet
			? {}
			: {
				"Content-Type": "application/json",
			},
		...(isGet ? {} : { body: requestBody }),
	});

	const data = await parseJsonSafely(response);
	const maybeMessage = data?.message?.toString?.() || "";

	if (data?.isHtml) {
		if (maybeMessage.includes(APPS_SCRIPT_NO_RETURN_TEXT)) {
			throw new Error("Server error: signup endpoint returned no response. Please update your Apps Script to always return output.");
		}

		throw new Error(`Server error: invalid response for action '${action}'. Please check Apps Script deployment and action handler.`);
	}

	if (maybeMessage.includes(APPS_SCRIPT_NO_RETURN_TEXT)) {
		throw new Error("Server error: signup endpoint returned no response. Please update your Apps Script to always return output.");
	}

	if (!response.ok) {
		throw new Error(data?.message || NETWORK_ERROR_MESSAGE);
	}

	return data;
};

const requestWithActionFallback = async ({ actions, params = {} }) => {
	let lastError = null;

	for (const action of actions) {
		try {
			const data = await requestApi({ action, method: "GET", params });

			if (
				data &&
				!Array.isArray(data) &&
				typeof data === "object" &&
				data.status === "error"
			) {
				lastError = new Error(data.message || NETWORK_ERROR_MESSAGE);
				continue;
			}

			return data;
		} catch (error) {
			lastError = error;
		}
	}

	throw lastError || new Error(NETWORK_ERROR_MESSAGE);
};

const asList = (data, keys = []) => {
	if (Array.isArray(data)) {
		return data;
	}

	for (const key of keys) {
		if (Array.isArray(data?.[key])) {
			return data[key];
		}
	}

	return [];
};

export const signupUser = async (payload) =>
	requestApi({ action: "signup", method: "POST", body: payload });

export const getUsers = async () => {
	const data = await requestWithActionFallback({ actions: ["getUsers", "users"] });
	return asList(data, ["users", "data", "result"]);
};

export const getEvents = async () => {
	const data = await requestWithActionFallback({ actions: ["getEvents", "events"] });
	return asList(data, ["events", "data", "result"]);
};

export const createEventRequest = async (payload) =>
	requestApi({ action: "createEvent", method: "POST", body: payload });

export const registerEventRequest = async (payload) =>
	requestApi({ action: "registerEvent", method: "POST", body: payload });

export default BASE_URL;

