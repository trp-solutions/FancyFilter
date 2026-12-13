/*
FancyFilter is licensed under the Apache License 2.0 license
https://github.com/trp-solutions/FancyFilter/blob/main/LICENSE
*/

let FancyFilter = (function(){
	'use strict';

	let filter_prefix = 'ffilter_';
	let options = {};

	function read_cookie(filtername){
		let cookies = document.cookie.split(';');
		for(let i=0;i<cookies.length;i++){
			let cookie = cookies[i].trim().split('=');
			if(cookie[0]===filtername){
				try {
					return JSON.parse(decodeURIComponent(cookie[1]));
				} catch (exception) {
					console.log('Malformed cookie value:',cookie[1]);
				}
				break;
			}
		}
		return {};
	}

	let store_options = ['path','domain','max-age','expires','secure','samesite'];
	function write_cookie(name, value){
		let cookie;
		if(Object.keys(value).length) {
			cookie = name+'='+encodeURIComponent(JSON.stringify(value));
		}
		else {
			cookie = name+'=;max-age=0';
		}
		for(let i=0;i<store_options.length;i++){
			if(options[store_options[i]]) cookie += ';'+store_options[i]+'='+options[store_options[i]];
		}
		document.cookie = cookie;
	}

	function set(filtername, key, value){
		filtername = filter_prefix+filtername;
		let cookie = read_cookie(filtername);
		if(typeof value === 'undefined' || value === null || value === ''){
			delete cookie[key];
		} else {
			cookie[key] = value;
		}
		write_cookie(filtername, cookie);
	}

	function set_multiple(filtername, values){
		filtername = filter_prefix+filtername;
		let cookie = read_cookie(filtername);
		Object.keys(values).forEach(function(key){
			let value = values[key];
			if(typeof value === 'undefined' || value === null || value === ''){
				delete cookie[key];
			} else {
				cookie[key] = value;
			}
		});
		write_cookie(filtername, cookie);
	}

	function toggle(filtername, key, value, set, defaults){
		filtername = filter_prefix+filtername;
		let cookie = read_cookie(filtername);
		if(typeof value === 'undefined'){
			delete cookie[key];
		} else {
			if(typeof cookie[key] === 'undefined') cookie[key] = defaults||[];
			const index = cookie[key].indexOf(value);
			if(set || typeof set === 'undefined') {
				if(index===-1) cookie[key].push(value);
			}
			else {
				if(index!==-1) cookie[key].splice(index, 1);
			}
		}
		write_cookie(filtername, cookie);
	}

	function reset(filtername){
		write_cookie(filter_prefix+filtername, {});
	}

	function set_filter_prefix(prefix){
		filter_prefix = prefix;
	}

	function set_option(option, value){
		options[option] = value;
	}

	return {
		set:set,
		set_multiple:set_multiple,
		toggle:toggle,
		reset:reset,
		set_option:set_option,
		set_filter_prefix:set_filter_prefix
	}
})()
