/**
 * @file test
 * */
import DatePicker from '../index';

describe('date-picker', () => {
    ['DatePicker', 'MonthPicker', 'WeekPicker', 'RangePicker'].forEach(name => {
        it(`${name} mounts its popup in getCalendarContainer`, () => {
            const Picker = name === 'DatePicker' ? DatePicker : DatePicker[name];
            const host = document.createElement('div');
            const picker = new Picker({data: {getCalendarContainer: () => host}});
            picker.attach(document.body);
            const trigger = picker.children.find(child => typeof child.getContainer === 'function');
            const container = trigger.getContainer();
            try {
                expect(container.parentNode).toBe(host);
            }
            finally {
                container.remove();
                picker.dispose();
            }
        });
    });
});


